import * as migration_20260805_063153_add_icon_fields_to_mv_cards from './20260805_063153_add_icon_fields_to_mv_cards';

export const migrations = [
  {
    up: migration_20260805_063153_add_icon_fields_to_mv_cards.up,
    down: migration_20260805_063153_add_icon_fields_to_mv_cards.down,
    name: '20260805_063153_add_icon_fields_to_mv_cards'
  },
];
