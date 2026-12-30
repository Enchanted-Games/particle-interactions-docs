# Upgrading to v0.11

This page serves as a rough guide to what has changed in v0.11 and how to update your existing packs from v0.10 to v0.11.

## Breaking changes

The changes under this section will cause unexpected issues and/or incorrect behaviour for outdated resourcepacks

### Texture config `layer` and `fallback_layer` fields

The `layer` and `fallback_layer` fields have been removed from all texture config types. This functionality has been replaced by a new `render_config` field directly in particle appearances.

In previous versions, you may have specified something like this to make a particle translucent and show its back face:
```json
// assets/my_cool_pack/eg_particle_interactions/appearances/sparkles_appearance.json
{
    // ...
    "texture_config": {
        "type": "block_texture",
        "layer": "translucent_backface"
    },
    // ...
}
```

To update this to v0.11, remove the old fields from the texture config and add the new `render_config` field like so:
```json
// assets/my_cool_pack/eg_particle_interactions/appearances/sparkles_appearance.json
{
    // ...
    "texture_config": {
        "type": "block_texture"
    },
    "render_config": {
        "alpha_handling": "translucent",
        "backface_culling": false
    },
    // ...
}
```
You can find more information about the format of `render_config` on the [particle appearances](/rp/particle-appearances.md) page

### Spark model scale

The model size of the `spark_shape` particle behaviour type has been adjusted to match standard billboard particles more closely.To update your scale values divide them by `3`, so a scale value of `6` should be changed to `2` in v0.11.

## Non-breaking changes & additions

### [Particle appearances](/rp/particle-appearances.md)

- Added new fields to particle appearances that allow you to specify mask textures for a particle: `mask_texture_config` and `mask_uv` 
    - Masks let you change the shape of the base texture by copying the alpha channel from the mask to the base texture. This is used for the new ice and glass particles
    - Masks do not render with Iris or OptiFine shaderpacks enabled, this isn't feasible to fix unfortunately
- Added a new optional field to the `spin_config` field: `spin_while_on_ground`. When set to `true` the particle can spin while it is on the floor, the default is `false`

### [Events](/rp/events.md)
- All `age_based_x` event actions have two new optional fields: `remap_min` and `remap_max`. These let you configure what value the action interpolates to and from, instead of being hardcoded to interpolate from the initial value to `0`
- Added a new event action: `set_facing_camera_mode`

### [Particle tweakers](/rp/particle-tweakers.md)

Added particle tweakers which let you disable some vanilla particles. Currently the only particle tweaker is `minecraft:spectral_arrow_effect` which can be used to disable the potion particles that spawn from spectral arrows.

### New debug screen

Added a new debug screen to make it easier to toggle debug options added by the mod
- Can be opened with <key>`F3`</key> + <key>`5`</key> (after enabling the keybind in the config)
- All debug options from the config screen have been moved into here
- Added a new debug option "reload_custom_assets" which reloads all particle interactions things added by resourcepacks. Note that this does not reload textures or anything else outside the `assets/<namespace>/eg_particle_interactions/` folder
