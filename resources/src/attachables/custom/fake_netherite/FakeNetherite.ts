import { createGenericArmorAttach } from "../../../../utils/GenericArmorGenerator";

const helmetPack = createGenericArmorAttach('ha:fake_netherite_helmet', "helmet", "textures/models/armor/netherite_1", "textures/models/armor/netherite_baby");
export const Helmet = helmetPack.baseArmor;
export const HelmetPlayer = helmetPack.plyArmor;


const chestPlatePack = createGenericArmorAttach('ha:fake_netherite_chestplate', "chest", "textures/models/armor/netherite_1", "textures/models/armor/netherite_baby");
export const ChestPlate = chestPlatePack.baseArmor;
export const ChestPlatePlayer = chestPlatePack.plyArmor;


const leggingsPack = createGenericArmorAttach('ha:fake_netherite_leggings', "leg", "textures/models/armor/netherite_2", "textures/models/armor/netherite_baby");
export const Leggings = leggingsPack.baseArmor;
export const LeggingsPlayer = leggingsPack.plyArmor;


const bootsPack = createGenericArmorAttach('ha:fake_netherite_boots', "boot", "textures/models/armor/netherite_1", "textures/models/armor/netherite_baby");
export const Boots = bootsPack.baseArmor;
export const BootsPlayer = bootsPack.plyArmor;