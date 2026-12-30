// https://vitepress.dev/guide/custom-theme
import { h } from "vue";
import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import VersionSwitcher from "@viteplus/versions/components/version-switcher.component.vue";
import { installVersionFallback } from "@viteplus/versions/fallback";
import Preview from "../components/Preview.vue";
import TreeGroup from "../components/TreeGroup.vue";
import TreeField from "../components/TreeField.vue";

import ParticleOverrideFormat from "../components/formats/ParticleOverrideFormat.vue";

import ParticleEmitterFormat from "../components/formats/emitter/ParticleEmitterFormat.vue";
import ParticleEmitterRuleFormat from "../components/formats/emitter/ParticleEmitterRuleFormat.vue";
import EmitterConditionFormat from "../components/formats/emitter/EmitterConditionFormat.vue";

import BlockConditionTypeFormat from "../components/formats/emitter/conditions/BlockConditionTypeFormat.vue";
import FluidConditionTypeFormat from "../components/formats/emitter/conditions/FluidConditionTypeFormat.vue";
import BiomeConditionTypeFormat from "../components/formats/emitter/conditions/BiomeConditionTypeFormat.vue";
import EntityConditionTypeFormat from "../components/formats/emitter/conditions/EntityConditionTypeFormat.vue";
import LightLevelConditionTypeFormat from "../components/formats/emitter/conditions/LightLevelConditionTypeFormat.vue";
import RawLightConditionTypeFormat from "../components/formats/emitter/conditions/RawLightConditionTypeFormat.vue";
import AndLogicConditionTypeFormat from "../components/formats/emitter/conditions/AndLogicConditionTypeFormat.vue";
import OrLogicConditionTypeFormat from "../components/formats/emitter/conditions/OrLogicConditionTypeFormat.vue";
import NotLogicConditionTypeFormat from "../components/formats/emitter/conditions/NotLogicConditionTypeFormat.vue";

import ParticleInteractionsEmitterType from "../components/formats/emitter/types/ParticleInteractionsEmitterType.vue";
import VanillaEmitterType from "../components/formats/emitter/types/VanillaEmitterType.vue";
import SpecialParticleEmitterType from "../components/formats/emitter/types/SpecialParticleEmitterType.vue";
import RandomEmitterType from "../components/formats/emitter/types/RandomEmitterType.vue";

import EventFormat from "../components/formats/events/EventFormat.vue";

import BlockListFormat from "../components/formats/lists/BlockListFormat.vue";
import FluidListFormat from "../components/formats/lists/FluidListFormat.vue";
import BiomeListFormat from "../components/formats/lists/BiomeListFormat.vue";
import EntityListFormat from "../components/formats/lists/EntityListFormat.vue";

import BlockPredicateFormat from "../components/formats/predicates/block/BlockPredicateFormat.vue";
import BlockListPredicateFormat from "../components/formats/predicates/block/BlockListPredicateFormat.vue";
import BlockStatePredicateFormat from "../components/formats/predicates/block/BlockStatePredicateFormat.vue";

import FluidPredicateFormat from "../components/formats/predicates/fluid/FluidPredicateFormat.vue";
import FluidListPredicateFormat from "../components/formats/predicates/fluid/FluidListPredicateFormat.vue";
import FluidStatePredicateFormat from "../components/formats/predicates/fluid/FluidStatePredicateFormat.vue";

import BiomePredicateFormat from "../components/formats/predicates/biome/BiomePredicateFormat.vue";
import BiomeListPredicateFormat from "../components/formats/predicates/biome/BiomeListPredicateFormat.vue";
import SingleBiomePredicateFormat from "../components/formats/predicates/biome/SingleBiomePredicateFormat.vue";

import EntityPredicateFormat from "../components/formats/predicates/entity/EntityPredicateFormat.vue";
import EntityListPredicateFormat from "../components/formats/predicates/entity/EntityListPredicateFormat.vue";
import SingleEntityPredicateFormat from "../components/formats/predicates/entity/SingleEntityPredicateFormat.vue";

import ParticleDefinitionFormat from "../components/formats/ParticleDefinitionFormat.vue";

import ParticleAppearanceFormat_0_11 from "../components/formats/appearance/ParticleAppearanceFormat-0-11.vue";
import ParticleAppearanceFormat_0_10 from "../components/formats/appearance/ParticleAppearanceFormat-0-10.vue";

import TextureConfigFormat_0_10 from "../components/formats/appearance/texture_0_10/TextureConfigFormat.vue";
import SpritesTextureConfigFormat_0_10 from "../components/formats/appearance/texture_0_10/SpritesTextureConfigFormat.vue";
import BlockTextureConfigFormat_0_10 from "../components/formats/appearance/texture_0_10/BlockTextureConfigFormat.vue";
import FluidTextureConfigFormat_0_10 from "../components/formats/appearance/texture_0_10/FluidTextureConfigFormat.vue";

import TextureConfigFormat_0_11 from "../components/formats/appearance/texture_0_11/TextureConfigFormat.vue";
import SpritesTextureConfigFormat_0_11 from "../components/formats/appearance/texture_0_11/SpritesTextureConfigFormat.vue";
import BlockTextureConfigFormat_0_11 from "../components/formats/appearance/texture_0_11/BlockTextureConfigFormat.vue";
import FluidTextureConfigFormat_0_11 from "../components/formats/appearance/texture_0_11/FluidTextureConfigFormat.vue";

import ColourSourceFormat from "../components/formats/appearance/colour/ColourSourceFormat.vue";
import ConstantColourSourceFormat from "../components/formats/appearance/colour/ConstantColourSourceFormat.vue";
import BlockTextureColourSourceFormat from "../components/formats/appearance/colour/BlockTextureColourSourceFormat.vue";
import BlockTintColourSourceFormat from "../components/formats/appearance/colour/BlockTintColourSourceFormat.vue";
import FluidTextureColourSourceFormat from "../components/formats/appearance/colour/FluidTextureColourSourceFormat.vue";
import FluidTintColourSourceFormat from "../components/formats/appearance/colour/FluidTintColourSourceFormat.vue";
import VariableColourSourceFormat from "../components/formats/appearance/colour/VariableColourSourceFormat.vue";
import RedstonePowerColourSourceFormat from "../components/formats/appearance/colour/RedstonePowerColourSourceFormat.vue";

import UVProviderFormat from "../components/formats/appearance/uv/UVProviderFormat.vue";
import SimpleUVProviderFormat from "../components/formats/appearance/uv/SimpleUVProviderFormat.vue";
import RandomUVProviderFormat from "../components/formats/appearance/uv/RandomUVProviderFormat.vue";

import BlockPaletteOverrideFormat from "../components/formats/palettes/BlockPaletteOverrideFormat.vue";
import FluidPaletteOverrideFormat from "../components/formats/palettes/FluidPaletteOverrideFormat.vue";
import StaticPaletteTypeFormat from "../components/formats/palettes/types/StaticPaletteTypeFormat.vue";
import TexturePaletteTypeFormat from "../components/formats/palettes/types/TexturePaletteTypeFormat.vue";

import FloatProviderFormat from "../components/formats/utility/FloatProviderFormat.vue";
import IntProviderFormat from "../components/formats/utility/IntProviderFormat.vue";
import RGBColourFormat from "../components/formats/utility/RGBColourFormat.vue";
import FluidTextureTypeFormat from "../components/formats/utility/FluidTextureTypeFormat.vue";
import Vector3Format from "../components/formats/utility/Vector3Format.vue";
import Vector3iFormat from "../components/formats/utility/Vector3iFormat.vue";
import FloatRangeFormat from "../components/formats/utility/FloatRangeFormat.vue";
import IntRangeFormat from "../components/formats/utility/IntRangeFormat.vue";
import FloatMathModifierFormat from "../components/formats/utility/FloatMathModifierFormat.vue";
import IntMathModifierFormat from "../components/formats/utility/IntMathModifierFormat.vue";
import Vector3MathModifierFormat from "../components/formats/utility/Vector3MathModifierFormat.vue";

import "./style.css";

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
    });
  },
  enhanceApp({ app, router, siteData }) {
    app.component("VersionSwitcher", VersionSwitcher);
    installVersionFallback(router, siteData);

    app.component("Preview", Preview);
    app.component("TreeGroup", TreeGroup);
    app.component("TreeField", TreeField);

    app.component("ParticleOverrideFormat", ParticleOverrideFormat);

    app.component("ParticleEmitterFormat", ParticleEmitterFormat);
    app.component("ParticleEmitterRuleFormat", ParticleEmitterRuleFormat);
    app.component("EmitterConditionFormat", EmitterConditionFormat);

    app.component("BlockConditionTypeFormat", BlockConditionTypeFormat);
    app.component("FluidConditionTypeFormat", FluidConditionTypeFormat);
    app.component("BiomeConditionTypeFormat", BiomeConditionTypeFormat);
    app.component("EntityConditionTypeFormat", EntityConditionTypeFormat);
    app.component("LightLevelConditionTypeFormat", LightLevelConditionTypeFormat);
    app.component("RawLightConditionTypeFormat", RawLightConditionTypeFormat);
    app.component("AndLogicConditionTypeFormat", AndLogicConditionTypeFormat);
    app.component("OrLogicConditionTypeFormat", OrLogicConditionTypeFormat);
    app.component("NotLogicConditionTypeFormat", NotLogicConditionTypeFormat);

    app.component("ParticleInteractionsEmitterType", ParticleInteractionsEmitterType);
    app.component("VanillaEmitterType", VanillaEmitterType);
    app.component("SpecialParticleEmitterType", SpecialParticleEmitterType);
    app.component("RandomEmitterType", RandomEmitterType);

    app.component("EventFormat", EventFormat);

    app.component("BlockListFormat", BlockListFormat);
    app.component("FluidListFormat", FluidListFormat);
    app.component("BiomeListFormat", BiomeListFormat);
    app.component("EntityListFormat", EntityListFormat);

    app.component("BlockPredicateFormat", BlockPredicateFormat);
    app.component("BlockListPredicateFormat", BlockListPredicateFormat);
    app.component("BlockStatePredicateFormat", BlockStatePredicateFormat);

    app.component("FluidPredicateFormat", FluidPredicateFormat);
    app.component("FluidListPredicateFormat", FluidListPredicateFormat);
    app.component("FluidStatePredicateFormat", FluidStatePredicateFormat);

    app.component("BiomePredicateFormat", BiomePredicateFormat);
    app.component("BiomeListPredicateFormat", BiomeListPredicateFormat);
    app.component("SingleBiomePredicateFormat", SingleBiomePredicateFormat);

    app.component("EntityPredicateFormat", EntityPredicateFormat);
    app.component("EntityListPredicateFormat", EntityListPredicateFormat);
    app.component("SingleEntityPredicateFormat", SingleEntityPredicateFormat);

    app.component("ParticleDefinitionFormat", ParticleDefinitionFormat);

    app.component("ParticleAppearanceFormat-0-11", ParticleAppearanceFormat_0_11);
    app.component("ParticleAppearanceFormat-0-10", ParticleAppearanceFormat_0_10);

    app.component("TextureConfigFormat-0-10", TextureConfigFormat_0_10);
    app.component("SpritesTextureConfigFormat-0-10", SpritesTextureConfigFormat_0_10);
    app.component("BlockTextureConfigFormat-0-10", BlockTextureConfigFormat_0_10);
    app.component("FluidTextureConfigFormat-0-10", FluidTextureConfigFormat_0_10);

    app.component("TextureConfigFormat-0-11", TextureConfigFormat_0_11);
    app.component("SpritesTextureConfigFormat-0-11", SpritesTextureConfigFormat_0_11);
    app.component("BlockTextureConfigFormat-0-11", BlockTextureConfigFormat_0_11);
    app.component("FluidTextureConfigFormat-0-11", FluidTextureConfigFormat_0_11);

    app.component("ColourSourceFormat", ColourSourceFormat);
    app.component("ConstantColourSourceFormat", ConstantColourSourceFormat);
    app.component("BlockTextureColourSourceFormat", BlockTextureColourSourceFormat);
    app.component("BlockTintColourSourceFormat", BlockTintColourSourceFormat);
    app.component("FluidTextureColourSourceFormat", FluidTextureColourSourceFormat);
    app.component("FluidTintColourSourceFormat", FluidTintColourSourceFormat);
    app.component("VariableColourSourceFormat", VariableColourSourceFormat);
    app.component("RedstonePowerColourSourceFormat", RedstonePowerColourSourceFormat);

    app.component("UVProviderFormat", UVProviderFormat);
    app.component("SimpleUVProviderFormat", SimpleUVProviderFormat);
    app.component("RandomUVProviderFormat", RandomUVProviderFormat);

    app.component("BlockPaletteOverrideFormat", BlockPaletteOverrideFormat);
    app.component("FluidPaletteOverrideFormat", FluidPaletteOverrideFormat);
    app.component("StaticPaletteTypeFormat", StaticPaletteTypeFormat);
    app.component("TexturePaletteTypeFormat", TexturePaletteTypeFormat);

    app.component("FloatProviderFormat", FloatProviderFormat);
    app.component("IntProviderFormat", IntProviderFormat);
    app.component("RGBColourFormat", RGBColourFormat);
    app.component("FluidTextureTypeFormat", FluidTextureTypeFormat);
    app.component("Vector3Format", Vector3Format);
    app.component("Vector3iFormat", Vector3iFormat);
    app.component("FloatRangeFormat", FloatRangeFormat);
    app.component("IntRangeFormat", IntRangeFormat);
    app.component("FloatMathModifierFormat", FloatMathModifierFormat);
    app.component("IntMathModifierFormat", IntMathModifierFormat);
    app.component("Vector3MathModifierFormat", Vector3MathModifierFormat);
  },
} satisfies Theme;
