import app from 'flarum/admin/app';
import Admin from 'flarum/common/extenders/Admin';

const t = (key) => app.translator.trans(`ernestdefoe-sheaf.admin.${key}`);

export default [
  new Admin().setting(() => ({
    setting: 'ernestdefoe-sheaf.max_quotes',
    type: 'number',
    label: t('max_quotes'),
    help: t('max_quotes_help'),
    min: 1,
    max: 50,
    placeholder: '10',
  })),
];
