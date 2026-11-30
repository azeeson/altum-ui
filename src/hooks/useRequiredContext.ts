/**
 * Обратно совместимое имя `getCtx`: принимает контексты со значением по умолчанию
 * `null` или `undefined`; `false` и `0` не считаются отсутствием провайдера.
 */
export {getCtx as useRequiredContext} from '../core/utils/bundle';
