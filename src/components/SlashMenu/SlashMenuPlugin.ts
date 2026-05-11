import { type EditorState, Plugin, PluginKey, type Transaction } from 'prosemirror-state';
import type { EditorView } from 'prosemirror-view';

export interface SlashMenuState {
  from: number;
  to: number;
  query: string;
  selectedIndex: number;
}

export const slashMenuPluginKey = new PluginKey<SlashMenuState | null>('slashMenu');

export const HEADING_COMMANDS = [
  { id: 'h1', label: 'Заголовок 1', level: 1 },
  { id: 'h2', label: 'Заголовок 2', level: 2 },
  { id: 'h3', label: 'Заголовок 3', level: 3 },
  { id: 'h4', label: 'Заголовок 4', level: 4 },
  { id: 'h5', label: 'Заголовок 5', level: 5 },
  { id: 'h6', label: 'Заголовок 6', level: 6 },
] as const;

const CLOSE_AFTER_EMPTY_QUERY_LENGTH = 3;

export type SlashCommand = (typeof HEADING_COMMANDS)[number];

export function getFilteredCommands(query: string): readonly SlashCommand[] {
  if (!query) {
    return HEADING_COMMANDS;
  }
  const lower = query.toLowerCase();

  return HEADING_COMMANDS.filter(
    (cmd) => cmd.label.toLowerCase().includes(lower),
  );
}

function detectSlash(state: EditorState): SlashMenuState | null {
  const { selection } = state;
  const $pos = selection.$from;

  // Меню показываем только в обычном абзаце и только если строка начинается со слэша.
  if ($pos.parent.type.name !== 'paragraph') return null;

  const text = $pos.parent.textContent;
  if (!text.startsWith('/')) return null;

  // Запоминаем участок от слэша до курсора. Позже его нужно удалить перед вставкой команды.
  const offset = $pos.parentOffset;
  if (offset === 0 || offset > text.length) return null;

  const from = $pos.pos - offset;
  const to = $pos.pos;
  const query = text.slice(1, offset);

  // Если пользователь уже набрал несколько букв, но подходящих команд нет, закрываем меню.
  if (query.length >= CLOSE_AFTER_EMPTY_QUERY_LENGTH && getFilteredCommands(query).length === 0) {
    return null;
  }

  return { from, to, query, selectedIndex: 0 };
}

export function executeCommand(view: EditorView, state: SlashMenuState, command: SlashCommand) {
  const { from, to } = state;
  const { state: editorState, dispatch } = view;

  const $from = editorState.doc.resolve(from);
  const blockPos = $from.before($from.depth);

  // Сначала убираем введенную слэш-команду, затем превращаем текущий блок в заголовок.
  let tr = editorState.tr;
  tr = tr.delete(from, to);
  tr = tr.setNodeMarkup(blockPos, editorState.schema.nodes.heading, { level: command.level });
  tr = tr.setMeta(slashMenuPluginKey, { close: true });
  dispatch(tr);
  view.focus();
}

function handleSlashKeyDown(view: EditorView, event: KeyboardEvent, state: SlashMenuState): boolean {
  const commands = getFilteredCommands(state.query);

  // Когда меню открыто, эти клавиши управляют меню, а не обычным вводом в редакторе.
  switch (event.key) {
    case 'ArrowDown': {
      event.preventDefault();
      const newIndex = state.selectedIndex + 1 >= commands.length ? 0 : state.selectedIndex + 1;
      const tr = view.state.tr.setMeta(slashMenuPluginKey, { navigate: newIndex });
      view.dispatch(tr);
      return true;
    }
    case 'ArrowUp': {
      event.preventDefault();
      const lastIndex = commands.length - 1;
      const newIndex = state.selectedIndex - 1 < 0 ? lastIndex : state.selectedIndex - 1;
      const tr = view.state.tr.setMeta(slashMenuPluginKey, { navigate: newIndex });
      view.dispatch(tr);
      return true;
    }
    case 'Enter': {
      event.preventDefault();
      const command = commands[Math.min(state.selectedIndex, commands.length - 1)];
      if (command) {
        executeCommand(view, state, command);
      }
      return true;
    }
    case 'Escape': {
      event.preventDefault();
      const tr = view.state.tr.setMeta(slashMenuPluginKey, { close: true });
      view.dispatch(tr);
      return true;
    }
    case 'ArrowLeft': {
      if (view.state.selection.$from.parentOffset <= 1) {
        const tr = view.state.tr.setMeta(slashMenuPluginKey, { close: true });
        view.dispatch(tr);
        return true;
      }
      return false;
    }
    case 'ArrowRight':
    case 'Backspace':
    case 'Delete':
      return false;
    default:
      return false;
  }
}

export const slashMenuPlugin = new Plugin<SlashMenuState | null>({
  key: slashMenuPluginKey,

  state: {
    init(): null {
      return null;
    },

    apply(tr: Transaction, prevState: SlashMenuState | null, _oldState: EditorState, newState: EditorState): SlashMenuState | null {
      const meta = tr.getMeta(slashMenuPluginKey);

      // Компонент меню и обработчики клавиш передают сюда простые команды: закрыть или сменить выбор.
      if (meta) {
        if (meta.close) return null;
        if (meta.navigate !== undefined && prevState) {
          return { ...prevState, selectedIndex: meta.navigate };
        }
        return prevState;
      }

      if (!tr.docChanged) return prevState;

      // После изменения текста заново проверяем, должна ли слэш-команда быть открыта.
      const detected = tr.getMeta('appendedTransaction') ? prevState : detectSlash(newState);

      return detected;
    },
  },

  props: {
    handleKeyDown(view: EditorView, event: KeyboardEvent): boolean {
      const state = slashMenuPluginKey.getState(view.state);
      if (!state) return false;

      return handleSlashKeyDown(view, event, state);
    },
  },
});
