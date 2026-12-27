/**
 * Компиляционный контракт: кнопка только с иконкой обязана иметь доступное имя.
 * Файл не входит в граф сборки — его проверяет `npm run typecheck`.
 */
import {Button} from './Button';
import {ButtonIcon} from '../ButtonIcon/ButtonIcon';
import {IconPlus} from '../../icons/icons/IconPlus';

export const withLabel = <Button iconOnly aria-label='Добавить' />;
export const iconProxy = <ButtonIcon icon={<IconPlus />} aria-label='Добавить' />;

// @ts-expect-error iconOnly без aria-label не компилируется
export const withoutLabel = <Button iconOnly />;

// @ts-expect-error ButtonIcon без aria-label не компилируется
export const iconProxyWithoutLabel = <ButtonIcon icon={<IconPlus />} />;
