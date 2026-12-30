::: danger
This is the documentation for v0.10 of the mod! If you are looking for newer versions, use the dropdown at the top of the page to change the version
:::

# Particle appearances

A particle appearances controls various visual aspects of a particle, such as its texture, light emission, scale, etc.

Particle appearances are loaded from the `assets/<namespace>/eg_particle_interactions/appearances/<path>.json` directory of a resourcepack. The id of the appearance becomes `<namespace>:<path>`, for example `assets/my_cool_pack/eg_particle_interactions/appearances/soul_sparkle.json` can be referenced by the id `my_cool_pack:soul_sparkle`

If two resourcepacks define a particle appearance with the same namespace and id, the pack with a higher load order takes priority and does not stack with other packs with a lower load order.

## JSON format

<ParticleAppearanceFormat-0-10></ParticleAppearanceFormat-0-10>

## Texture config types

### `sprites` type

<SpritesTextureConfigFormat-0-10 name="" desc="fields"></SpritesTextureConfigFormat-0-10>

### `block_texture` type

Uses the particle texture for the current block if the particle has been spawned with a block context, or a random sprite from a set of fallback sprites otherwise.

For this type, the translucency is calculated automatically. The `layer` field is only used to control the back face rendering of the particle unless the fallback sprites are being used.

<BlockTextureConfigFormat-0-10 name="" desc="fields"></BlockTextureConfigFormat-0-10>

### `fluid_texture` type

Uses either the still or flowing texture for the current fluid if the particle has been spawned with a fluid context, or a random sprite from a set of fallback sprites otherwise.

For this type, the translucency is calculated automatically. The `layer` field is only used to control the back face rendering of the particle unless the fallback sprites are being used.

<FluidTextureConfigFormat-0-10 name="" desc="fields"></FluidTextureConfigFormat-0-10>

## Colour source types

### `constant` type

<ConstantColourSourceFormat name="" desc="fields"></ConstantColourSourceFormat>

### `block_texture` type

A random entry from the palette for the current block state if the particle has been spawned with a block context. See [Particle Palettes](/rp/palette-overrides) for more info.

<BlockTextureColourSourceFormat name="" desc="fields"></BlockTextureColourSourceFormat>

### `block_tint` type

The [tint](https://minecraft.wiki/w/Block_colors) for the current block state if the particle has been spawned with a block context.

<BlockTintColourSourceFormat name="" desc="fields"></BlockTintColourSourceFormat>

### `fluid_texture` type

A random entry from the palette for the current fluid state if the particle has been spawned with a fluid context. See [Particle Palettes](/rp/palette-overrides) for more info.

<FluidTextureColourSourceFormat name="" desc="fields"></FluidTextureColourSourceFormat>

### `fluid_tint` type

The [tint](https://minecraft.wiki/w/Block_colors) for the current fluid state if the particle has been spawned with a fluid context.

<FluidTintColourSourceFormat name="" desc="fields"></FluidTintColourSourceFormat>

### `variable` type

Takes a base colour and ransomises it for each particle instance.

<VariableColourSourceFormat name="" desc="fields"></VariableColourSourceFormat>

### `redstone_power` type

Calculates the redstone power level of a redstone component then returns the tint of redstone dust with that power level.

<RedstonePowerColourSourceFormat name="" desc="fields"></RedstonePowerColourSourceFormat>

## Model offset

Model offset is applied in 'model space'.

For the default billboarded quad model, it is a `1x1` quad centered around the origin `0, 0, 0`. This means a model offset of `[0, 0.5, 0]` would move it upwards so that the bottom edge is aligned with the origin. This offset is applied _before_ billboarding and scaling, so going with our `[0, 0.5, 0]` example, the billboarding would now be centered on the bottom face of the particle instead of the center.

Below is an image demonstrating this for a particle with a scale of `3` and model offset of `[0, 0.5, 0]`

<img src="/images/demo/model_offset.png" />

1. Initial state of the model
2. Model is offset by `0.5` vertically, now the bottom edge is aligned to the origin
3. Billboarding is applied, notice how the bottom edge didnt move as billboarding is done relative to the origin.
4. Finally the scale of `3` is applied

Some particles present in the mod by default use this technique, such as surface lava bubble particles or honey drop particles when landed. This makes them look a little more natural as they are meant to look 'stuck' to the surface below them.

## UV provider types

### `simple` type

<SimpleUVProviderFormat name="" desc="fields"></SimpleUVProviderFormat>

### `random_within_sprite` type

Picks a random section of the current sprite to display based on the particle scale, this works in a very similar way to how vanilla `block` particles look.

Whenever the sprite changes, a different section of the new sprite is chosen to be displayed.

<RandomUVProviderFormat name="" desc="fields"></RandomUVProviderFormat>

## Facing camera mode variables

### `camera_pitch`

Returns the camera pitch rotation

### `camera_yaw`

Returns the camera yaw rotation

### `point_towards_camera_pitch`

Calculates the pitch angle from the particle position to the camera position. In practice makes the particle always look towards the camera position similar to Minecraft Bedrock Edition particles

### `point_towards_camera_yaw`

Same as `point_towards_camera_pitch` but for the yaw angle
