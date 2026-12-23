/**
 * Module used to define items and their properties.
 */
declare namespace Item {
    /**
     * @param id string ID of the item
     * @returns Item numeric ID by it's string ID or just returns it's numeric ID 
     * if input was a numeric ID.
     */
    function getNumericId(id: string | number): number;
    /**
     * @internal Use {@link Item.getNumericId} instead.
     */
    function getIntegerIdByNameId(nameId: string): number;

    /**
     * Gets NativeItem instance that can be used to apply some properties to the
     * item.
     * @param id string ID of the item
     * @returns NativeItem instance associated with this item.
     * @deprecated Since 3.1.1b127 every property became part of {@link Item}.
     */
    function getItemById(id: string): NativeItem;

    /**
     * Object used in {@link Item.createItem} and {@link Item.createThrowableItem}
     * methods to specify general item parameters.
     */
    interface ItemParams {
        /**
         * Maximum item in stack size.
         * @default 64
         */
        stack?: number;
        /**
         * If true, the item will not be added to creative.
         * @default false
         */
        isTech?: boolean;
        /**
         * @since 2.2.0b76
         */
        category?: number;
    }

    /**
     * Creates new item using specified parameters.
     * @param nameID string ID of the item; you should register it via 
     * {@link IDRegistry.genItemID} call first
     * @param name item name in English; add translations to the name using
     * {@link Translation} module, all translation to the item and block names are
     * applied automatically
     * @param texture texture data used to create item
     * @param params additional item parameters
     */
    function createItem(nameID: string, name: string, texture: TextureData, params?: ItemParams): NativeItem;

    /**
     * Object used in {@link Item.createFoodItem} method
     * to specify general food item parameters.
     */
    interface FoodParams extends ItemParams {
        /**
         * Amount of hunger restored by this food in halfs.
         * @default 1 // 0.5 hunger unit
         */
        food?: number;
    }

    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function isFood(id: number | string): boolean;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function getNutrition(id: number | string): number;
    /**
     * Creates eatable item using specified parameters.
     * @param nameID string ID of the item. You should register it via 
     * {@link IDRegistry.genItemID} call first
     * @param name item name in English; add translations to the name using
     * {@link Translation} module, all translation to the item and block names are
     * applied automatically
     * @param texture texture data used to create item
     * @param params additional item parameters
     */
    function createFoodItem(nameID: string, name: string, texture: TextureData, params?: FoodParams): NativeItem;

    /**
     * @deprecated Use {@link Item.createItem} and {@link Recipes.addFurnaceFuel} instead.
     * @throws Unsupported usage.
     */
    function createFuelItem(nameID: string, name: string, texture: TextureData, params?: ItemParams): void;

    /**
     * Object used in {@link Item.createArmorItem} method
     * to specify general armor item parameters.
     */
    interface ArmorParams {
        /**
         * If `true`, the item will not be added to creative.
         * @default false
         */
        isTech?: boolean,
        /**
         * Armor durability, the more it is, the more hits the armor will resist.
         * @default 1
         */
        durability?: number,
        /**
         * Armor protection.
         * @default 0
         */
        armor?: number,
        /**
         * Relative path to the armor model texture from the mod assets directory.
         * @default "textures/logo.png"
         */
        texture?: string,
        /**
         * Armor type, should be one of the `helmet`, `chestplate`, `leggings` or `boots`.
         */
        type: ArmorType,
        /**
         * Knockback resistance, that the player will have when wearing the following armor.
         * It must be value from 0 (no knockback resistance) to 1 (full knockback resistance).
         * @default 0
         */
        knockbackResist?: number;
    }

    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function isArmor(id: number | string): boolean;
    /**
     * Natural armor points, that also is displayed above hotbar.
     * @param id numeric item ID
     * @returns Natural armor half points.
     * @since 2.4.0b119
     */
    function getArmorValue(id: number | string): number;
    /**
     * @param id string or numeric item ID
     */
    function setArmorDamageable(id: number | string, damageable: boolean): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function isArmorDamageable(id: number | string): boolean;
    /**
     * Creates armor item using specified parameters.
     * @param nameID string ID of the item; you should register it via 
     * {@link IDRegistry.genItemID} call first
     * @param name item name in English; add translations to the name using
     * {@link Translation} module, all translation to the item and block names are
     * applied automatically
     * @param texture texture data used to create item
     * @param params general armor item parameters object, the armor type there is required
     */
    function createArmorItem(nameID: string, name: string, texture: TextureData, params: ArmorParams): NativeItem;

    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function isThrowable(id: number | string): boolean;
    /**
     * Creates throwable item using specified parameters.
     * @param nameID string ID of the item; you should register it via 
     * {@link IDRegistry.genItemID} call first
     * @param name item name in English; add translations to the name using
     * {@link Translation} module, all translation to the item and block names are
     * applied automatically
     * @param texture texture data used to create item
     * @param params additional item parameters
     */
    function createThrowableItem(nameID: string, name: string, texture: TextureData, params?: ItemParams): NativeItem;

    /**
     * @param id numeric item ID
     * @returns `true` if given item is vanilla item, `false` otherwise.
     */
    function isNativeItem(id: number): boolean;

    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function setMaxStack(id: number | string, size: number): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function setMaxStackSize(id: number | string, size: number): void;
    /**
     * @param id numeric item ID
     * @returns Maximum stack size for the specified item.
     * @deprecated Use same function with data parameter.
     */
    function getMaxStack(id: number): number;
    /**
     * @param id numeric item ID
     * @returns Maximum stack size for the specified item.
     * @since 2.2.0b1 pre-alpha
     */
    function getMaxStack(id: number, data: number): number;
    /**
     * @param id string item ID
     * @param data specific item data, `0` by default
     * @returns Maximum stack size for the specified item.
     * @since 3.1.1b127
     */
    function getMaxStack(id: string, data?: number): number;
    /**
     * @param id string or numeric item ID
     * @param data specific item data, `0` by default
     * @returns Maximum stack size for the specified item.
     * @since 3.1.1b127
     */
    function getMaxStackSize(id: number | string, data?: number): number;

    /**
     * @param id numeric item ID
     * @param data item data, since 3.1.1b127 could be optional, `0` by default
     * @returns Current item name.
     */
    function getName(id: number, data?: number, extra?: ItemExtraData): string;
    /**
     * @param id numeric item ID
     * @param data item data
     * @param encode no longer supported, do not use this parameter
     * @returns Current item name.
     * @deprecated Use same method without last parameter.
     */
    function getName(id: number, data: number, encode: any): string;

    /**
     * @since 3.1.1b127
     */
    function getDynamicIconOverride(id: number, count: number, data: number, extra: ItemExtraData): void;

    /**
     * @param id numeric item ID
     * @returns `true`, if an item with such ID exists, `false` otherwise.
     * @since 2.2.1b94 (not worked before)
     */
    function isValid(id: number): boolean;
    /**
     * @param id numeric item ID
     * @param data no longer supported, do not use this parameter
     * @returns `true`, if an item with such ID exists, `false` otherwise.
     * @deprecated Use same method without last parameter.
     */
    function isValid(id: number, data: number): boolean;

    /**
     * Adds item to creative inventory.
     * @param id string or numeric item ID
     * @param count amount of the item to be added, generally
     * should be `1` (and by default too)
     * @param data item data, `0` by default
     */
    function addToCreative(id: number | string, count?: number, data?: number, extra?: ItemExtraData): void;
    /**
     * Creates group of creative items.
     * @param name name of group
     * @param displayedName name of group in game
     * @param ids array of items in group
     */
    function addCreativeGroup(name: string, displayedName: string, ids: number[]): void;
    /**
     * Creates group of creative items. Displayed name taken from `name`.
     * @param name name of group
     * @param ids array of items in group
     * @since 3.1.1b127
     */
    function addCreativeGroup(name: string, ids: number[]): void;
    /**
     * Adds or creates a creative group with specified item.
     * @param name name of group
     * @param displayedName name of group in game
     * @param id single numeric or string id in group
     * @since 3.1.1b127
     */
    function addToCreativeGroup(name: string, displayedName: string, id: number | string): void;

    /**
     * Applies several properties via one method call.
     * @param numericID numeric item ID
     * @deprecated Consider using appropriate setters instead.
     */
    function describeItem(numericID: number, description: object): void;

    /**
     * Sets item creative category.
     * @param id string or numeric item ID
     * @param category item category, should be one of the 
     * {@link EItemCategory} values
     */
    function setCategory(id: number | string, category: number): void;
    /**
     * Sets item creative category.
     * @param id string or numeric item ID
     * @param category item category, should be one of the 
     * {@link EItemCategory} values
     * @since 3.1.1b127
     */
    function setCreativeCategory(id: number | string, category: number): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function getCategory(id: number | string): EItemCategory;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function getCreativeCategory(id: number | string): EItemCategory;

    /**
     * Specifies how the item can be enchanted.
     * @param id string or numeric item ID
     * @param enchant enchant type defining when enchants can or cannot be
     * applied to this item, one of the {@link EEnchantType}
     * @param value quality of the enchants that are applied, the higher this 
     * value is, the better enchants you get with the same level, since 3.1.1b127 could be optional
     */
    function setEnchantType(id: number | string, enchant: number, value?: number): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function setEnchantability(id: number | string, type: number, value: number): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function getEnchantSlot(id: number | string): number;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function getEnchantValue(id: number | string): number;

    /**
     * Specifies what items can be used to repair this item in the anvil.
     * @param id string or numeric item ID
     * @param items array of numeric item IDs to be used as repair items
     */
    function addRepairItemIds(id: number | string, items: number[]): void;
    /**
     * Specifies what items can be used to repair this item in the anvil.
     * @param id string or numeric item ID
     * @param items array of numeric item IDs to be used as repair items
     * @since 3.1.1b127
     */
    function addRepairItems(id: number | string, items: (number | string)[]): void;
    /**
     * Specifies what items can be used to repair this item in the anvil.
     * @param id string or numeric item ID
     * @param repairId string or numeric repair item ID
     * @since 3.1.1b127
     */
    function addRepairItemId(id: number | string, repairId: number | string): void;
    /**
     * Specifies what items can be used to repair this item in the anvil.
     * @param id string or numeric item ID
     * @param repairId string or numeric repair item ID
     * @since 3.1.1b127
     */
    function addRepairItem(id: number | string, repairId: number | string): void;

    /**
     * Specifies how the player should hold the item.
     * @param id string or numeric item ID
     * @param enabled if true, player holds the item as a tool, not as a simple
     * item
     */
    function setToolRender(id: number | string, enabled: boolean): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function isToolRender(id: number | string): boolean;

    /**
     * Specifies how the player should hold the item.
     * @param id string or numeric item ID
     * @param enabled if true, player holds the item as a tool, not as a simple
     * item
     */
    function setHandEquipped(id: number | string, enabled: boolean): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function isHandEquipped(id: number | string): boolean;

    /**
     * Sets item maximum data value.
     * @param id string or numeric item ID
     * @param damage maximum data value for the item
     */
    function setMaxDamage(id: number | string, damage: number): void;
    /**
     * @param id numeric item ID
     * @returns Maximum damage value for the specified item.
     */
    function getMaxDamage(id: number | string): number;
    /**
     * @param id numeric item ID
     * @param data specific item data, `0` by default
     * @returns Maximum damage value for the specified item.
     * @since 3.1.1b127
     */
    function getMaxDamage(id: number | string, data: number): number;

    /**
     * Sets item as glint (like enchanted tools or golden apple).
     * @param id string or numeric item ID
     * @param enabled if true, the item will be displayed as glint item
     */
    function setGlint(id: number | string, enabled: boolean): void;
    /**
     * @param id string or numeric item ID
     * @param data specific item data, `0` by default
     * @since 3.1.1b127
     */
    function isGlint(id: number | string, data?: number, extra?: ItemExtraData): void;

    /**
     * Allows to click with item on liquid blocks.
     * @param id string or numeric item ID
     * @param enabled if true, liquid blocks can be selected on click
     */
    function setLiquidClip(id: number | string, enabled: boolean): void;
    /**
     * @param id string or numeric item ID
     * @param data specific item data, `0` by default
     * @since 3.1.1b127
     */
    function isLiquidClip(id: number | string, data?: number): boolean;

    /**
     * @param id string or numeric item ID
     * @deprecated No longer supported. Probably?
     */
    function setStackedByData(id: number | string, enabled: boolean): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function isStackedByData(id: number | string): boolean;

    /**
     * Allows item to be put in offhand slot.
     * @param id string or numeric item ID
     * @since 2.0.4b35
     */
    function setAllowedInOffhand(id: number | string, allowed: boolean): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function isAllowedInOffhand(id: number | string): boolean;

    /**
     * 
     * @param id string or numeric item ID
     * @since 2.4.0b119
     */
    function setShouldDespawn(id: number | string, should: boolean): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function isShouldDespawn(id: number | string): boolean;

    /**
     * 
     * @param id string or numeric item ID
     * @since 2.4.0b119
     */
    function setFireResistant(id: number | string, resistant: boolean): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function isFireResistant(id: number | string): boolean;

    /**
     * @param id string or numeric item ID
     * @since 2.4.0b119
     */
    function setExplodable(id: number | string, explodable: boolean): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function isExplodable(id: number | string): boolean;

    /**
     * Sets additional properties for the item, uses Minecraft mechanisms to
     * set them. Full list of properties is currently unavailable.
     * @param id string or numeric item ID
     * @param props JSON string containing some of the properties
     */
    function setProperties(id: number | string, props: string): void;

    /**
     * Sets animation type for the item.
     * @param id string or numeric item ID
     * @param animType use animation type, one of the {@link EItemAnimation} 
     * values
     */
    function setUseAnimation(id: number | string, animType: number): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function getUseAnimation(id: number | string): EItemAnimation;

    /**
     * Limits maximum use duration. This is useful to create such items as bows.
     * @param id string or numeric item ID
     * @param duration maximum use duration in ticks
     */
    function setMaxUseDuration(id: number | string, duration: number): void;
    /**
     * @param id string or numeric item ID
     * @param data specific item data, `0` by default
     * @since 3.1.1b127
     */
    function getMaxUseDuration(id: number | string, data?: number, extra?: ItemExtraData): number;

    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function setRequiresIconOverride(id: number | string, enabled: boolean): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function isRequiresIconOverride(id: number | string): boolean;

    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function setMirroredSprite(id: number | string, enabled: boolean): void;
    /**
     * @param id string or numeric item ID
     * @since 3.1.1b127
     */
    function isMirroredSprite(id: number | string): boolean;

    /**
     * Same as {@link Item.registerUseFunction}, but supports numeric IDs only.
     */
    function registerUseFunctionForID(numericID: number, useFunc: Callback.ItemUseFunction): void;

    /**
     * Registers function that is called when user touches some block in the
     * world with specified item.
     * @param nameID string or numeric ID of the item
     * @param useFunc function that is called when such an event occurs
     */
    function registerUseFunction(nameID: string | number, useFunc: Callback.ItemUseFunction): void;

    /**
     * Same as {@link Item.registerThrowableFunction}, but supports numeric IDs only.
     */
    function registerThrowableFunctionForID(numericID: number, useFunc: Callback.ProjectileHitFunction): void;

    /**
     * Registers function that is called when throwable item with specified ID
     * hits block or entity.
     * @param nameID string or numeric ID of the item
     * @param useFunc function that is called when such an event occurs
     */
    function registerThrowableFunction(nameID: string | number, useFunc: Callback.ProjectileHitFunction): void;

    /**
     * Registers item ID as requiring item icon override and registers function
     * to perform such an override.
     * @param nameID string or numeric ID of the item
     * @param func function that is called to override item icon. Should return 
     * {@link Item.TextureData} object to be used for the item. See 
     * {@link Callback.ItemIconOverrideFunction} documentation for details
     */
    function registerIconOverrideFunction(nameID: string | number, func: Callback.ItemIconOverrideFunction): void;

    /**
     * Registers function to perform item name overrides.
     * Since 2.4.0b122-4 also supports vanilla items and blocks.
     * @param nameID string or numeric ID of the item
     * @param func function that is called to override item name. Should return 
     * string to be used as new item name
     */
    function registerNameOverrideFunction(nameID: string | number, func: Callback.ItemNameOverrideFunction): void;

    /**
     * Registers function to be called when player uses item in the air (not on
     * the block).
     * @param nameID string or numeric ID of the item
     * @param func function that is called when such an event occurs
     */
    function registerNoTargetUseFunction(nameID: string | number, func: Callback.ItemUseNoTargetFunction): void;

    /**
     * Registers function to be called when player doesn't complete using item
     * that has maximum use time set with {@link Item.setMaxUseDuration} function.
     * Vanilla bow uses this function with max use duration of 72000 ticks.
     * @param nameID string or numeric ID of the item
     * @param func function that is called when such an event occurs
     */
    function registerUsingReleasedFunction(nameID: string | number, func: Callback.ItemUsingReleasedFunction): void;

    /**
     * Registers function to be called when player completes using item
     * that has maximum use time set with {@link Item.setMaxUseDuration} function.
     * @param nameID string or numeric ID of the item
     * @param func function that is called when such an event occurs
     */
    function registerUsingCompleteFunction(nameID: string | number, func: Callback.ItemUsingCompleteFunction): void;

    /**
     * Registers function to be called when item is dispensed from dispenser.
     * @param nameID string or numeric ID of the item
     * @param func function that is called when such an event occurs
     */
    function registerDispenseFunction(nameID: string | number, func: Callback.ItemDispensedFunction): void;

    /**
     * Invoke click on the block in world. Its designed for server-side
     * mods interactions. Also internally calls `invokeUseItemOn`.
     * @param coords coords of click on the block
     * @param item item which used on the block
     * @param noModCallback if `true`, mod ItemUse callback will be not executed
     * @param entity player which clicked on the block
     */
    function invokeItemUseOn(coords: Callback.ItemUseCoordinates, item: ItemInstance, noModCallback: boolean, entity: number): void;

    /**
     * Invoke click on the block in world without target. Its designed for server-side
     * mods interactions. Also internally calls `invokeUseItemNoTarget`.
     * @param item item which used on the block
     * @param noModCallback if `true`, mod ItemUse callback will be not executed
     */
    function invokeItemUseNoTarget(item: ItemInstance, noModCallback: boolean): void;

    /**
     * Used to determine whether or not calling {@link Item.registerNameOverrideFunction}
     * is required, called internally with `true` from this function.
     * @param forced can be disabled and enabled later
     * @since 3.1.1b127
     */
    function setNameOverrideCallbackForced(id: string | number, forced: boolean): void;
    /**
     * @since 3.1.1b127
     */
    function overrideCurrentName(name: string): void;
    /**
     * @since 3.1.1b127
     */
    function overrideCurrentIcon(textureName: string, textureData: number): void;
    /**
     * @since 3.1.1b127
     */
    function getLastIconOverridePath(): string;

    /**
     * Class representing item used to set it's properties.
     * @deprecated Use {@link Item} methods instead.
     */
    interface NativeItem {
        addRepairItem(id: number): void;
        addRepairItems(id: number[]): void;
        setAllowedInOffhand(allowed: boolean): void;
        setArmorDamageable(damageable: boolean): void;
        setCreativeCategory(category: number): void;
        setEnchantType(type: number): void;
        setEnchantType(enchant: number, value: number): void;
        setEnchantability(enchant: number, value: number): void;
        setGlint(glint: boolean): void;
        setHandEquipped(equipped: boolean): void;
        setLiquidClip(clip: boolean): void;
        setMaxDamage(maxDamage: number): void;
        setMaxStackSize(maxStack: number): void;
        setMaxUseDuration(duration: number): void;
        setProperties(props: string): void;
        setStackedByData(stacked: boolean): void;
        setUseAnimation(animation: number): void;
    }

    /**
     * Represents item texture data. For example, if *\/items-opaque* folder 
     * contains file *nugget_iron_0.png*, you should pass `"nugget_iron"` as 
     * texture name and `0` as texture index. *_N* suffix can be omitted, but it is
     * generally not recommended.
     */
    interface TextureData {
        /**
         * Texture name, name of the file stored in the *\/items-opaque* asset
         * folder without extension and *_N* suffixes.
         */
        name: string,

        /**
         * Texture index defined by *_N* texture suffix.
         * @default 0
         */
        data?: number,

        /**
         * @deprecated Same as data, so data is preferred in all cases.
         */
        meta?: number
    }
    
    /**
     * All items name override functions object.
     * @internal
     */
    const nameOverrideFunctions: {
        [key: number]: Callback.ItemNameOverrideFunction
    };

    /**
     * All items icon override functions object.
     * @internal
     */
    const iconOverrideFunctions: {
        [key: number]: Callback.ItemIconOverrideFunction
    };

	/**
	 * Once upon a time, a new way of registering items, however,
	 * in current state, either does not work or is undesirable to use.
     * @deprecated Since 3.1.1b127 warnings user of usage in developer mode.
	 */
	interface ItemLegacyPrototype {
        type: "createItem" | "createFoodItem" | "createArmorItem" | "createThrowableItem",
		init?: () => void,
		getName: (item: null) => Nullable<string>,
		getTexture: (item: null) => Nullable<TextureData>,
		getDefineParams?: (item: null) => Nullable<Item.ItemParams | Item.ArmorParams | Item.FoodParams>,
		getMaxDamage?: (item: null) => Nullable<number>,
		getCategory?: (item: null) => Nullable<number>,
		getEnchant?: (item: null) => Nullable<number>,
		getUseAnimation?: (item: null) => Nullable<EItemAnimation | number>,
		getMaxUseDuration?: (item: null) => Nullable<number>,
        /**
         * Cannot be used, because of properties should be passed as string,
         * but properties here internally depends on object.
         */
		getProperties?: (item: null) => Nullable<object>,
		isToolRender?: (item: null) => Nullable<boolean>,
		isStackedByData?: (item: null) => Nullable<boolean>,
		isEnchanted?: (item: null) => Nullable<boolean>,
		getToolMaterial?: (item: null) => Nullable<string | ToolAPI.ToolMaterial>,
		getToolTarget?: (item: null) => Nullable<string[]>,
		getToolPrototype?: (item: null) => Nullable<ToolAPI.ToolParams>,
		getArmorFuncs?: (item: null) => Nullable<Armor.IArmorJSCallback>,
		onUsed?: (coords: Vector, item: ItemInstance, block: Tile) => void,
        /**
         * Unused at all.
         */
		onTick?: (item: null) => void,
		onThrowableImpact?: (projectile: number, item: ItemInstance, target: Callback.ProjectileHitTarget) => void
	}

    /**
     * @deprecated Should not be used in new mods, consider using {@link Item} 
     * properties setters instead.
     */
    function setPrototype(nameID: any, prototype: ItemLegacyPrototype): void;
}
