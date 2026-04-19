import Button from '../Button/Button';
import BoldIcon from '../Icons/BoldIcon';
import ItalicIcon from '../Icons/ItalicIcon';
import StrikethroughIcon from '../Icons/StrikethroughIcon';
import UnderlineIcon from '../Icons/UnderlineIcon';
import styles from './SelectionMenu.module.scss';

const SelectionMenu = () => {
  return (
    <div className={styles.selectionMenuContainer}>
      <Button icon={<BoldIcon />} />
      <Button icon={<ItalicIcon />} />
      <Button icon={<UnderlineIcon />} />
      <Button icon={<StrikethroughIcon />} />
    </div>
  )
};

export default SelectionMenu;