::: danger
This is the documentation for v0.10 of the mod! If you are looking for newer versions, use the dropdown at the top of the page to change the version
:::

# List of particle origins

| Origin id | Usecase |
|-----------|---------|
| `default` | Shorthand that includes every other particle origin |
| `block/placed` | A block has been placed |
| `block/broken` | A block has been broken |
| `block/brushed` | A block has been brushed with a brush |
| `block/stripped` | A block has been stripped with an axe |
| `block/tilled` | A block has been tilled with a hoe |
| `block/flattened` | A block has been flattened with a shovel (eg: dirt -> path block) |
| `block/crack` | A block is being mined |
| `block/falling_block_landed` | A falling block has landed |
| `block/falling_block_falling` | A falling block is falling |
| `block/falling_block_unstable` | A falling block is above air or a non-full block |
| `block/ambient_leaves` | Introduced in `v0.10.2`. Particles that spawn underneath leaf blocks. This only works for blocks that already spawn leaf particles, you cannot use this to add ambient leaf particles to stone for example |
| `block/redstone_interacted_with` | A repeater, comparator, or redstone dust has been interacted with |
| `block/walked_through` | A player has walked throuh a block |
| `block/sprinted_on` | An entity is sprinting on a block |
| `block/mace_smash` | An entity has been hit by a mace and block particles are spawned |
| `block/sulfur_cube_consumed` | A player has given a sulfur cube a block |
| `block/generic` | Any other instances of the vanilla `block` or `block_crumble` particle not covered by another origin |
| `fluid/placed` | A fluid has been placed |
| `fluid/water/entity_entered` | An entity has entered water (replaced the vanilla `splash` particles) |
| `fluid/water/entity_entered_bubbles` | An entity has entered water (replaced the vanilla `bubble` particles) |
