declare namespace Item {
    function getIntegerIdByNameId(nameId: Nullable<string>): number;
    function isFood(id: number): boolean;
    function isFood(nameId: Nullable<string>): boolean;
    function isArmor(id: number): boolean;
    function isArmor(nameId: Nullable<string>): boolean;
    function isThrowable(id: number): boolean;
    function isThrowable(nameId: Nullable<string>): boolean;
    function getNutrition(id: number): number;
    function getNutrition(nameId: Nullable<string>): number;
    function getArmorValue(id: number): number;
    function getArmorValue(nameId: Nullable<string>): number;
    function isArmorDamageable(id: number): boolean;
    function isArmorDamageable(nameId: Nullable<string>): boolean;
    function isRequiresIconOverride(id: number): boolean;
    function isRequiresIconOverride(nameId: Nullable<string>): boolean;
    function isToolRender(id: number): boolean;
    function isToolRender(nameId: Nullable<string>): boolean;
    function isHandEquipped(id: number): boolean;
    function isHandEquipped(nameId: Nullable<string>): boolean;
    function getUseAnimation(id: number): number;
    function getUseAnimation(nameId: Nullable<string>): number;
    function isStackedByData(id: number): boolean;
    function isStackedByData(nameId: Nullable<string>): boolean;
    function isAllowedInOffhand(id: number): boolean;
    function isAllowedInOffhand(nameId: Nullable<string>): boolean;
    function isShouldDespawn(id: number): boolean;
    function isShouldDespawn(nameId: Nullable<string>): boolean;
    function isFireResistant(id: number): boolean;
    function isFireResistant(nameId: Nullable<string>): boolean;
    function isExplodable(id: number): boolean;
    function isExplodable(nameId: Nullable<string>): boolean;
    function isMirroredSprite(id: number): boolean;
    function isMirroredSprite(nameId: Nullable<string>): boolean;
    function getEnchantSlot(id: number): number;
    function getEnchantSlot(nameId: Nullable<string>): number;
    function getEnchantValue(id: number): number;
    function getEnchantValue(nameId: Nullable<string>): number;
    /**
     * @param data default `0`
     */
    function getMaxDamage(id: number, data?: number): number;
    /**
     * @param data default `0`
     */
    function getMaxDamage(nameId: Nullable<string>, data?: number): number;
    function getCategory(id: number): number;
    function getCategory(nameId: Nullable<string>): number;
    function getCreativeCategory(id: number): number;
    function getCreativeCategory(nameId: Nullable<string>): number;
    /**
     * @param data default `0`
     */
    function isLiquidClip(id: number, data?: number): boolean;
    /**
     * @param data default `0`
     */
    function isLiquidClip(nameId: Nullable<string>, data?: number): boolean;
    /**
     * @param data default `0`
     */
    function getMaxStackSize(id: number, data?: number): number;
    /**
     * @param data default `0`
     */
    function getMaxStackSize(nameId: Nullable<string>, data?: number): number;
    /**
     * @param data default `0`
     */
    function getMaxStack(id: number, data?: number): number;
    /**
     * @param data default `0`
     */
    function getMaxStack(nameId: Nullable<string>, data?: number): number;
    /**
     * @param data default `0`
     */
    function isGlint(id: number, data?: number): boolean;
    /**
     * @param data default `0`
     */
    function isGlint(nameId: Nullable<string>, data?: number): boolean;
    /**
     * @param data default `0`
     */
    function getName(id: number, data?: number): string;
    /**
     * @param data default `0`
     */
    function getName(nameId: Nullable<string>, data?: number): string;
    /**
     * @param data default `0`
     */
    function getMaxUseDuration(id: number, data?: number): number;
    /**
     * @param data default `0`
     */
    function getMaxUseDuration(nameId: Nullable<string>, data?: number): number;
    function setGlint(id: number, enabled: boolean): void;
    function setGlint(nameId: Nullable<string>, enabled: boolean): void;
    function setToolRender(id: number, enabled: boolean): void;
    function setToolRender(nameId: Nullable<string>, enabled: boolean): void;
    function setHandEquipped(id: number, enabled: boolean): void;
    function setHandEquipped(nameId: Nullable<string>, enabled: boolean): void;
    function setLiquidClip(id: number, enabled: boolean): void;
    function setLiquidClip(nameId: Nullable<string>, enabled: boolean): void;
    function setUseAnimation(id: number, animation: number): void;
    function setUseAnimation(nameId: Nullable<string>, animation: number): void;
    function setMaxUseDuration(id: number, duration: number): void;
    function setMaxUseDuration(nameId: Nullable<string>, duration: number): void;
    function setMaxDamage(id: number, damage: number): void;
    function setMaxDamage(nameId: Nullable<string>, damage: number): void;
    function setMaxStack(id: number, size: number): void;
    function setMaxStack(nameId: Nullable<string>, size: number): void;
    function setMaxStackSize(id: number, size: number): void;
    function setMaxStackSize(nameId: Nullable<string>, size: number): void;
    function setStackedByData(id: number, enabled: boolean): void;
    function setStackedByData(nameId: Nullable<string>, enabled: boolean): void;
    function setAllowedInOffhand(id: number, enabled: boolean): void;
    function setAllowedInOffhand(nameId: Nullable<string>, enabled: boolean): void;
    function setShouldDespawn(id: number, enabled: boolean): void;
    function setShouldDespawn(nameId: Nullable<string>, enabled: boolean): void;
    function setFireResistant(id: number, enabled: boolean): void;
    function setFireResistant(nameId: Nullable<string>, enabled: boolean): void;
    function setExplodable(id: number, enabled: boolean): void;
    function setExplodable(nameId: Nullable<string>, enabled: boolean): void;
    function setMirroredSprite(id: number, enabled: boolean): void;
    function setMirroredSprite(nameId: Nullable<string>, enabled: boolean): void;
    function setProperties(id: number, properties: string): void;
    function setProperties(nameId: Nullable<string>, properties: string): void;
    function setRequiresIconOverride(id: number, enabled: boolean): void;
    function setRequiresIconOverride(nameId: Nullable<string>, enabled: boolean): void;
    function setArmorDamageable(id: number, enabled: boolean): void;
    function setArmorDamageable(nameId: Nullable<string>, enabled: boolean): void;
    function setEnchantability(id: number, type: number, value: number): void;
    function setEnchantability(nameId: Nullable<string>, type: number, value: number): void;
    function setEnchantType(id: number, type: number, value: number): void;
    function setEnchantType(nameId: Nullable<string>, type: number, value: number): void;
    function addRepairItemId(id: number, repairId: Nullable<string | number>): void;
    function addRepairItemId(nameId: Nullable<string>, repairId: Nullable<string | number>): void;
    function addRepairItem(id: number, repairId: Nullable<string | number>): void;
    function addRepairItem(nameId: Nullable<string>, repairId: Nullable<string | number>): void;
    function setCreativeCategory(id: number, category: number): void;
    function setCreativeCategory(nameId: Nullable<string>, category: number): void;
    function setNameOverrideCallbackForced(id: number, forced: boolean): void;
    function setNameOverrideCallbackForced(nameId: Nullable<string>, forced: boolean): void;
    /**
     * @param count default `1`
     * @param data default `0`
     */
    function addToCreative(id: number, count?: number, data?: number): void;
    /**
     * @param count default `1`
     * @param data default `0`
     */
    function addToCreative(nameId: Nullable<string>, count?: number, data?: number): void;
    function addToCreativeGroup(groupName: string, displayName: string, id: number): void;
    function addToCreativeGroup(groupName: string, displayName: string, nameId: Nullable<string>): void;
    function getItemById(id: number): NativeItem;
    function getItemById(nameId: Nullable<string>): NativeItem;
    function getNumericId(nameId: Nullable<string>): number;
    function getNumericId(id: number): number;
    function createItem(id: number, nameId: string, name: string, iconName: Nullable<string>, iconIndex: number): NativeItem;
    function createArmorItem(id: number, nameId: string, name: string, iconName: Nullable<string>, iconIndex: number, texture: string, slot: number, defense: number, durability: number, knockbackResist: number): NativeItem;
    function createThrowableItem(id: number, nameId: string, name: string, iconName: Nullable<string>, iconIndex: number): NativeItem;
    function createFoodItem(id: number, nameId: string, name: string, iconName: Nullable<string>, iconIndex: number, food: number): NativeItem;
    function isGlint(id: number, data: number, extra: any): boolean;
    function isGlint(nameId: Nullable<string>, data: number, extra: any): boolean;
    function getMaxUseDuration(id: number, data: number, extra: any): number;
    function getMaxUseDuration(nameId: Nullable<string>, data: number, extra: any): number;
    function setCategory(id: number, category: number): void;
    function setCategory(nameId: Nullable<string>, category: number): void;
    function addToCreative(id: number, count: number, data: number, extra: any): void;
    function addToCreative(nameId: Nullable<string>, count: number, data: number, extra: any): void;
    function addCreativeGroup(groupName: string, displayName: string, idsObject: any): void;
    function addCreativeGroup(groupName: string, ids: any): void;
    function getName(id: number, data: number, extra: any): string;
    function getName(nameId: Nullable<string>, data: number, extra: any): string;
    function addRepairItems(id: Nullable<number | string>, repairIds: any[]): void;
    function addRepairItemIds(id: Nullable<number | string>, repairIds: any[]): void;
    function isValid(id: number): boolean;
    function isValid(nameId: Nullable<string>): boolean;
    function invokeUseItemOn(id: number, count: number, data: number, extra: any, x: number, y: number, z: number, side: number, vx: number, vy: number, vz: number, entity: any): void;
    function invokeUseItemNoTarget(id: number, count: number, data: number, extra: any): void;
    function overrideCurrentName(name: string): void;
    function overrideCurrentIcon(name: string, index: number): void;
    function getLastIconOverridePath(): string;
    function getDynamicIconOverride(id: number, count: number, data: number, extra: ItemExtraData): string;
    function setEnchantType(id: number, type: number): void;
    function setEnchantType(nameId: Nullable<string>, type: number): void;
}
