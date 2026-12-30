# Events

Events can react to certain things a particle does and change something about the particle, such as its size or appearance. Events can be defined in two different places:
- In a [particle appearance](/rp/particle-appearances)
- In the [`events` component](/rp/particle-definitions#particle-components)

## Event trigger types

### `tick` type

Triggers every tick, does not have any additional fields.

### `on_ground` type

Triggers when the particle is on the ground.

<TreeGroup name="" desc="fields">
    <TreeField icon="bool" name="oneshot" desc="[html]Optional, defaults to <code>true</code>. If set to true, triggers once when the particle lands. If set to false, triggers every tick while the particle is on the ground."></TreeField>
</TreeGroup>

### `in_air` type

Triggers when the particle is not the ground.

<TreeGroup name="" desc="fields">
    <TreeField icon="bool" name="oneshot" desc="[html]Optional, defaults to <code>true</code>. If set to true, triggers once on the first tick when the particle is not on the ground. If set to false, triggers every tick while the particle is not on the ground."></TreeField>
</TreeGroup>

### `on_bounce` type

Triggers when the particle bounces. Only triggers if the particle has a bounciness value larger than `0` set in the `physics/bounciness` component. Does not have any additional fields.

### `on_spawn` type

Triggers on the first tick of the particle existing. Does not have any additional fields.

### `in_fluid` type

Triggers when the particle is in a fluid.

<TreeGroup name="" desc="fields">
    <TreeField icon="bool" name="oneshot" desc="Optional, defaults to true. If set to true, triggers once on the first tick when the particle enters a fluid. If set to false, triggers every tick while the particle is in a fluid."></TreeField>
    <TreeField icon="int" name="minimum_particle_age" desc="[html]Optional, defaults to <code>0</code>. If the particle age is less than this value, this trigger won't fire."></TreeField>
    <FluidPredicateFormat name="fluid_predicate" desc="Optional. If specified, the trigger will only fire if the predicate passes against the fluid."></FluidPredicateFormat>
</TreeGroup>

### `exited_fluid` type

Triggers once when the particle exits a fluid.

<TreeGroup name="" desc="fields">
    <FluidPredicateFormat name="fluid_predicate" desc="Optional. If specified, the trigger will only fire if the predicate passes against the fluid."></FluidPredicateFormat>
</TreeGroup>

### `after_ticks` type

Triggers after the particle has existed for a certain number of ticks.

<TreeGroup name="" desc="fields">
    <TreeField icon="bool" name="oneshot" desc="Optional, defaults to true. If set to true, triggers once. If set to false, triggers every tick after the particle has existed for the specified amount of ticks."></TreeField>
    <TreeField icon="int" name="ticks" desc="The amount of ticks the particle must have existed for."></TreeField>
</TreeGroup>

### `after_lifetime_percent` type

Triggers after the particle has existed for a certain percentage of its lifetime. For example, if the particle has a lifetime of `100` ticks and has existed for `50` ticks, the particle has existed for `50%` of its lifetime.

<TreeGroup name="" desc="fields">
    <TreeField icon="bool" name="oneshot" desc="Optional, defaults to true. If set to true, triggers once when the particle has existed for the specified lifetime percentage. If set to false, triggers every tick after the particle has existed for the specified lifetime percentage."></TreeField>
    <TreeField icon="float" name="lifetime_percentage" desc="[html]The lifetime percentage between <code>0</code> and <code>1</code> (inclusive). For example, <code>0.25</code> means <code>25%</code> of the particle lifetime."></TreeField>
</TreeGroup>

### `random_chance` type

Has a random chance to trigger every tick, optionally within a certain lifetime percentage range.

<TreeGroup name="" desc="fields">
    <TreeField icon="float" name="chance" desc="[html]A value between <code>0</code> and <code>1</code>. How often this trigger can fire. Setting this to <code>1</code> makes it fire every tick, whereas setting this to <code>0</code> makes it extremely unlikely to fire."></TreeField>
    <FloatRangeFormat name="lifetime_percentage_range" desc="Optional. If specified, the particle lifetime percentage must be within this range for the trigger to have a chance of firing."></FloatRangeFormat>
</TreeGroup>

## Action types

### `set_appearance` type

Changes the [particle appearance](/rp/particle-appearances) to something else.

<TreeGroup name="" desc="fields">
    <TreeField icon="particle-interactions-id" name="appearance" desc="[html]The id of a particle appearance to set for the particle when the action runs."></TreeField>
</TreeGroup>

### `modify_scale` type

Modifies the particle scale with math operations.

<FloatMathModifierFormat name="" desc="fields"></FloatMathModifierFormat>

### `modify_model_offset` type

Modifies the particle model offset with math operations.

<Vector3MathModifierFormat name="" desc="fields"></Vector3MathModifierFormat>

### `set_model_offset` type

Set the particle model offset.

<TreeGroup name="" desc="fields">
    <Vector3Format name="value" desc=""></Vector3Format>
</TreeGroup>

### `modify_light_emission` type

Modifies the particle light emission with math operations.

<IntMathModifierFormat name="" desc="fields"></IntMathModifierFormat>

### `age_based_scale` type

Sets the particle scale based on its age. If the particle is within the lifetime percentage range specified, a value is calculated from 0 to 1 based on how far along the range it is, called the 'age based value'. This age based value is then used to interpolate between the value of `remap_min` and `remap_max`.

When the age based value is 0, the output is the value of `remap_min`. When the age based value is 0.5, the output is the value exactly in the middle of `remap_min` and `remap_max`, and so on.

<TreeGroup name="" desc="fields">
    <FloatRangeFormat name="lifetime_percentage_range"></FloatRangeFormat>
    <TreeField name="remap_min" icon="float|object" desc="[html]Optional, defaults to <code>initial</code> particle property value. A <a href='/rp/events#particle-property-values'>particle property value</a>, or single float acting as a shorthand for the <code>static</code> particle property value"></TreeField>
    <TreeField name="remap_max" icon="float|object" desc="[html]Optional, defaults to <code>0</code> particle property value. Same format as remap_min"></TreeField>
</TreeGroup>

### `age_based_light_emission` type

Sets the particle light emission based on its age. This works in the same way as the [`age_based_scale` type](/rp/events#age-based-scale-type).

<TreeGroup name="" desc="fields">
    <FloatRangeFormat name="lifetime_percentage_range"></FloatRangeFormat>
    <TreeField name="remap_min" icon="int|object" desc="[html]Optional, defaults to <code>initial</code> particle property value. An <a href='/rp/events#integer-particle-property-values'>integer particle property value</a>, or single int acting as a shorthand for the <code>static</code> particle property value"></TreeField>
    <TreeField name="remap_max" icon="int|object" desc="[html]Optional, defaults to <code>0</code> particle property value. Same format as remap_min"></TreeField>
</TreeGroup>

### `age_based_alpha` type

Sets the particle opacity based on its age. This works in the same way as the [`age_based_scale` type](/rp/events#age-based-scale-type).

<TreeGroup name="" desc="fields">
    <FloatRangeFormat name="lifetime_percentage_range"></FloatRangeFormat>
    <TreeField name="remap_min" icon="float|object" desc="[html]Optional, defaults to <code>initial</code> particle property value. A <a href='/rp/events#particle-property-values'>particle property value</a>, or single float acting as a shorthand for the <code>static</code> particle property value"></TreeField>
    <TreeField name="remap_max" icon="float|object" desc="[html]Optional, defaults to <code>0</code> particle property value. Same format as remap_min"></TreeField>
</TreeGroup>

### `set_uv` type

Sets the particle uv.

<TreeGroup name="" desc="fields">
    <UVProviderFormat name="uv" desc="A uv provider"></UVProviderFormat>
    <TreeField name="modify_mask_uv" icon="bool" desc="[html]Optional, defaults to <code>false</code>. If set to true, modifies the mask texture uv instead"></TreeField>
</TreeGroup>

### `modify_gravity` type

Modifies the particle gravity with math operations.

<FloatMathModifierFormat name="" desc="fields"></FloatMathModifierFormat>

### `modify_velocity` type

Modifies the particle velocity with math operations.

<Vector3MathModifierFormat name="" desc="fields"></Vector3MathModifierFormat>

### `modify_lifetime` type

Modifies the particle lifetime with math operations.

<IntMathModifierFormat name="" desc="fields"></IntMathModifierFormat>

### `spawn_particle` type

Spawns a particle relative to the particles' current position.

<TreeGroup name="" desc="fields">
    <ParticleEmitterFormat name="emitter" desc="An emitter."></ParticleEmitterFormat>
    <TreeGroup name="velocity_provider" desc="A velocity provider.">
        <TreeField icon="string" name="type" desc="[html]Optional, defaults to <code>static</code>. The type of velocity emitter. Can be one of the following: <code>static</code> or <code>relative</code>."></TreeField>
        <Vector3Format name="value" desc="If <code>type</code> is set to <code>static</code>, this value is used directly as the particle velocity. If <code>type</code> is set to <code>relative</code>, this value is multiplied by the velocity of the original particle."></Vector3Format>
    </TreeGroup>
    <Vector3Format name="pos_offset" desc="Optional. Offsets the position the particle is emitted from."></Vector3Format>
</TreeGroup>

### `kill` type

Removes the particle. Has no additional fields.

## Particle property values

### `initial`

Returns the initial property value of the particle appearance. Has no additional fields.

### `static`

Returns a static value

<TreeGroup name="" desc="fields">
    <TreeField icon="float" name="value" desc="A floating point number"></TreeField>
</TreeGroup>

### `modify_initial`

Gets the initial property value of the particle appearance and applies a float math modifier to it.

<TreeGroup name="" desc="fields">
    <FloatMathModifierFormat name="modifier"></FloatMathModifierFormat>
</TreeGroup>

## Integer particle property values

### `initial`

Returns the initial property value of the particle appearance. Has no additional fields.

### `static`

Returns a static value

<TreeGroup name="" desc="fields">
    <TreeField icon="int" name="value" desc="An integer number"></TreeField>
</TreeGroup>

### `modify_initial`

Gets the initial property value of the particle appearance and applies an integer math modifier to it.

<TreeGroup name="" desc="fields">
    <IntMathModifierFormat name="modifier"></IntMathModifierFormat>
</TreeGroup>