/**
 * Module used to manipulate local player. Player is also an entity in Minecraft, so 
 * you can use all the functions from {@link Entity} module as well. To get player's 
 * entity uid, call {@link Player.getLocal} or {@link Player.getServer} depends on usage.
 * Most of the methods are client-side, use {@link PlayerActor} instead.
 */
declare namespace Player {
    /**
     * Gets server player uid or local one if client connected to
     * remote server and client uid is available.
     * @returns `-1` if there is no player, for example, on dedicated servers
     */
    function get(): number;

    /**
     * Gets local player entity uid, which can be used in various
     * client operations with player, like {@link Player.getPointed}.
     * @returns `-1` if there is no player, for example, on dedicated servers
     * @since 2.3.1b115
     */
    function getLocal(): number;

    /**
     * Gets player entity uid, which can be used in various
     * server operations with player, like {@link Player.addItemToInventory}.
     * @returns `-1` if there is no player, for example, on dedicated servers
     * @since 2.3.1b115
     */
    function getServer(): number;

    // TODO: Unimplemented methods, at least for b121.
    // /**
    //  * Returns name for specified entity, which is also known as name tag.
    //  */
    // function getNameForEnt(entityUid: number): string;
    // /**
    //  * Returns name for local player, which is also known as name tag.
    //  */
    // function getName(): void;

    /**
     * @returns Current dimension numeric uid, one of the {@link EDimension} 
     * values or custom dimension ID.
     */
    function getDimension(): number;

    /**
     * @returns `true` if specified entity is of player type, `false` otherwise.
     * @deprecated Works only with local player, use {@link Entity.getType} instead.
     */
    function isPlayer(entityUid: number): boolean;

    /**
     * Entity pointed data, which is used in {@link Player.getPointed}.
     */
    interface PointedData {
        /**
         * Pointed block position.
         */
        pos: BlockPosition,
        /**
         * Look vector.
         */
        vec: Vector,
        /**
         * Pointed block data, if player doesn't look at the block,
         * air block is returned.
         */
        block: Tile,
        /**
         * Pointed entity, if no entity's pointed, returns `-1`.
         */
        entity: number
    }

    /**
     * Fetches information about the objects player is currently pointing.
     */
    function getPointed(): PointedData;

    /**
     * Simulates local player rotation by specified delta.
     * @param deltaX horizontal radians offset
     * @param deltaY vertical radians offset
     * @since 2.4.0b120 (implemented in 2.3.1b116)
     */
    function localPlayerTurn(deltaX: number, deltaY: number): void;

    /**
     * @deprecated Consider use {@link Player.getInventorySlot} instead.
     */
    function getInventory(loadPart: any, handleEnchant: any, handleNames: any): void;

    /**
     * Adds items to player's inventory, stacking them if possible.
     * @param id item ID
     * @param count item count
     * @param data item data
     * @param extra item extra
     * @param preventDrop if set to false, function drops items that could not be 
     * added to player's inventory, destroys them otherwise
     * @deprecated Client-side only, use {@link PlayerActor.addItemToInventory} instead.
     */
    function addItemToInventory(id: number, count: number, data: number, extra?: ItemExtraData, preventDrop?: boolean): void;

    /**
     * @returns Item in player's hand.
     */
    function getCarriedItem(): ItemInstance;

    /**
     * Sets item in player's hand.
     * @param id item ID
     * @param count item count
     * @param data item data
     * @param extra item extra
     * @deprecated Client-side only, use {@link PlayerActor.setInventorySlot}
     * or {@link Entity.setCarriedItem} instead.
     */
    function setCarriedItem(id: number, count: number, data: number, extra?: ItemExtraData): void;

    /**
     * @returns Player's current offhand item information.
     */
    function getOffhandItem(): ItemInstance;

    /**
     * Sets current offhand item for the player.
     * @param id item ID
     * @param count item count
     * @param data item data
     * @param extra item extra
     * @deprecated Client-side only, use {@link Entity.setOffhandItem} instead.
     */
    function setOffhandItem(id: number, count: number, data: number, extra?: ItemExtraData): void;

    /**
     * Decreases carried item count by specified number.
     * @param count amount of items to decrease carried item by,
     * default value is `1`
     * @deprecated Client-side only, use {@link PlayerActor.setInventorySlot}
     * or {@link Entity.setCarriedItem} instead.
     */
    function decreaseCarriedItem(count?: number): void;

    /**
     * @param slot slot ID, from 0 to 36
     * @returns Information about item in the specified inventory slot.
     */
    function getInventorySlot(slot: number): ItemInstance;

    /**
     * Sets contents of the specified inventory slot.
     * @param slot slot ID, from 0 to 36
     * @param id item ID
     * @param count item count
     * @param data item data
     * @param extra item extra
     * @deprecated Client-side only, use {@link PlayerActor.setInventorySlot} instead.
     */
    function setInventorySlot(slot: number, id: number, count: number, data: number, extra?: ItemExtraData): void;

    /**
     * @param slot armor slot ID, should be one of the {@link EArmorType} 
     * values.
     * @returns Information about item in the specified armor slot.
     */
    function getArmorSlot(slot: number): ItemInstance;

    /**
     * Sets contents of the specified armor slot.
     * @param slot armor slot ID, should be one of the {@link EArmorType} 
     * values
     * @param id item ID
     * @param count item count
     * @param data item data
     * @param extra item extra
     * @deprecated Client-side only, use {@link PlayerActor.setArmor} instead.
     */
    function setArmorSlot(slot: number, id: number, count: number, data: number, extra?: ItemExtraData): void;

    /**
     * @returns Currently selected inventory slot, from 0 to 8.
     */
    function getSelectedSlotId(): number;

    /**
     * Selects currently selected inventory slot.
     * @param slot slot ID to be selected, from 0 to 8
     */
    function setSelectedSlotId(slot: number): void;

    /**
     * @since 3.2.0b129
     * @returns `true` if player move input vector is NOT zero
     */
    function wantsMove(): boolean;
    /**
     * Returns data about moving player by look angle. One example:
     * if player go forward - x is + 1, if go back - x is - 1,
     * if staying - x is 0. Working even if player riding on any mob.
     * @since 3.1.1b127 (since 3.2.0b129 returns GenericPos3)
     */
    function getMoveInputVector(): Vector | GenericPos3;
    /**
     * @since 3.2.0b129
     */
    function getMoveInputVectorX(): number;
    /**
     * @since 3.2.0b129
     */
    function getMoveInputVectorY(): number;
    /**
     * @since 3.2.0b129
     */
    function getMoveInputVectorZ(): number;

    /**
     * @returns Current player's position.
     */
    function getPosition(): Vector;
    /**
     * @since 3.2.0b129
     */
    function getX(): number;
    /**
     * @since 3.2.0b129
     */
    function getY(): number;
    /**
     * @since 3.2.0b129
     */
    function getZ(): number;

    /**
     * Sets specified coordinates as player's position.
     * @deprecated Client-side only, use {@link Entity.setPosition} instead.
     */
    function setPosition(x: number, y: number, z: number): void;
    /**
     * @since 3.2.0b129
     * @deprecated Client-side only, use {@link Entity.setX} instead.
     */
    function setX(x: number): void;
    /**
     * @since 3.2.0b129
     * @deprecated Client-side only, use {@link Entity.setY} instead.
     */
    function setY(y: number): void;
    /**
     * @since 3.2.0b129
     * @deprecated Client-side only, use {@link Entity.setZ} instead.
     */
    function setZ(z: number): void;

    /**
     * Changes current player position by specified vector.
     * @deprecated Client-side only, use {@link Entity.addPosition} instead.
     */
    function addPosition(x: number, y: number, z: number): void;

    /**
     * Get player's velocity.
     * @returns Currently {@link Vector} containing player's velocity.
     */
    function getVelocity(): Vector;
    /**
     * @since 3.2.0b129
     */
    function getVelocityX(): number;
    /**
     * @since 3.2.0b129
     */
    function getVelocityY(): number;
    /**
     * @since 3.2.0b129
     */
    function getVelocityZ(): number;

    /**
     * Set player's velocity using velocity vector.
     * @param x velocity
     * @param y velocity
     * @param z velocity
     * @deprecated Client-side only, use {@link Entity.setVelocity} instead.
     */
    function setVelocity(x: number, y: number, z: number): void;
    /**
     * @since 3.2.0b129
     * @deprecated Client-side only, use {@link Entity.setVelocityX} instead.
     */
    function setVelocityX(x: number): void;
    /**
     * @since 3.2.0b129
     * @deprecated Client-side only, use {@link Entity.setVelocityY} instead.
     */
    function setVelocityY(y: number): void;
    /**
     * @since 3.2.0b129
     * @deprecated Client-side only, use {@link Entity.setVelocityZ} instead.
     */
    function setVelocityZ(z: number): void;

    /**
     * Updates current entity's velocity by specified values.
     * @deprecated Client-side only, use {@link Entity.addVelocity} instead.
     */
    function addVelocity(x: number, y: number, z: number): void;

    /**
     * Interface used to manipulate player's experience.
     * @deprecated Consider using {@link Player.getExperience}, 
     * {@link Player.setExperience}, {@link Player.addExperience}.
     */
    interface PlayerExperience {
        /**
         * @returns Player's current experience.
         */
        get(): number;

        /**
         * Sets player's experience.
         * @param exp experience value to be set
         */
        set(exp: number): void;

        /**
         * Adds specified amount of experience to the current value.
         * @param exp amount to be added
         */
        add(exp: number): void;
    }

    /**
     * @returns An object that allows to manipulate player experience.
     * @deprecated Consider using {@link Player.getExperience}, 
     * {@link Player.setExperience}, {@link Player.addExperience}.
     */
    function experience(): PlayerExperience;

    /**
     * @returns Player's current experience.
     */
    function getExperience(): number;

    /**
     * Sets player's experience.
     * @param exp experience value to be set
     * @deprecated Client-side only, use {@link PlayerActor.setExperience} instead.
     */
    function setExperience(exp: number): void;

    /**
     * Adds specified amount of experience to the current value.
     * @param exp amount to be added
     * @deprecated Client-side only, use {@link PlayerActor.addExperience} instead.
     */
    function addExperience(exp: number): void;

    /**
     * Interface used to manipulate player's level.
     * @deprecated Consider using {@link Player.getLevel}, 
     * {@link Player.setLevel}, {@link Player.addLevel}.
     */
    interface PlayerLevel {
        /**
         * @returns Player's current level.
         */
        get(): number;

        /**
         * Sets player's level.
         * @param level level value to be set
         */
        set(level: number): void;

        /**
         * Adds specified amount of level to the current value.
         * @param level amount to be added
         */
        add(level: number): void;
    }

    /**
     * @returns An object that allows to manipulate player level.
     * @deprecated Consider using {@link Player.getLevel}, 
     * {@link Player.setLevel}, {@link Player.addLevel}.
     */
    function level(): PlayerLevel;

    /**
     * @returns Player's current level.
     */
    function getLevel(): number;

    /**
     * Sets player's level.
     * @param level level value to be set
     * @deprecated Client-side only, use {@link PlayerActor.setLevel} instead.
     */
    function setLevel(level: number): void;

    /**
     * Adds specified amount of level to the current value.
     * @param level amount to be added
     * @deprecated Client-side only, use {@link PlayerActor.setLevel} instead.
     */
    function addLevel(level: number): void;

    /**
     * Interface used to manipulate player's flying ability and state.
     * @deprecated Consider using {@link Player.getFlyingEnabled}, 
     * {@link Player.setFlyingEnabled}, {@link Player.getFlying}
     * and {@link Player.setFlying}.
     */
    interface PlayerFlying {
        /**
         * @returns `true` if player is flying, `false` otherwise.
         */
        get(): boolean;

        /**
         * Changes player's current flying state, call {@link Player.PlayerFlying.setEnabled}
         * to be able to set this property to `true`.
         * @param enabled whether the player should fly or not
         */
        set(enabled: boolean): void;

        /**
         * @returns `true` if player is allowed to fly, `false` otherwise.
         */
        getEnabled(): boolean;

        /**
         * Enables or disables player's ability to fly.
         * @param enabled whether the player can fly or not
         */
        setEnabled(enabled: boolean): void;
    }

    /**
     * @returns An object that allows to manipulate player flying ability and
     * state.
     * @deprecated Consider using {@link Player.getFlyingEnabled}, 
     * {@link Player.setFlyingEnabled}, {@link Player.getFlying}, {@link Player.setFlying}.
     */
    function flying(): PlayerFlying;

    /**
     * @returns `true` if player is allowed to fly, `false` otherwise.
     */
    function getFlyingEnabled(): boolean;

    /**
     * Enables or disables player's ability to fly.
     * @param enabled whether the player can fly or not
     * @deprecated Client-side only, use {@link PlayerActor.setCanFly} instead.
     */
    function setFlyingEnabled(enabled: boolean): void;

    /**
     * @returns `true` if player is flying, `false` otherwise.
     */
    function getFlying(): boolean;

    /**
     * Changes player's current flying state, call {@link Player.setFlyingEnabled}
     * to be able to set this property to `true`.
     * @param enabled whether the player should fly or not
     */
    function setFlying(enabled: boolean): void;

    /**
     * Interface used to manipulate player's exhaustion.
     * @deprecated Consider using {@link Player.getExhaustion} and
     * {@link Player.setExhaustion}.
     */
    interface PlayerExhaustion {
        /**
         * @returns Player's current exhaustion.
         */
        get(): number;

        /**
         * Sets player's exhaustion.
         * @param value exhaustion value to be set
         */
        set(value: number): void;
    }

    /**
     * @returns An object that allows to manipulate player's exhaustion.
     * @deprecated Consider using {@link Player.getExhaustion} and
     * {@link Player.setExhaustion}.
     */
    function exhaustion(): PlayerExhaustion;

    /**
     * @returns Player's current exhaustion.
     */
    function getExhaustion(): number;

    /**
     * Sets player's exhaustion.
     * @param value exhaustion value to be set
     * @since 2.0.1b17 (not worked before)
     * @deprecated Client-side only, use {@link PlayerActor.setExhaustion} instead.
     */
    function setExhaustion(value: number): void;

    /**
     * Interface used to manipulate player's hunger.
     * @deprecated Consider using {@link Player.getHunger} and
     * {@link Player.setHunger}.
     */
    interface PlayerHunger {
        /**
         * @returns Player's current hunger.
         */
        get(): number;

        /**
         * Sets player's hunger.
         * @param value hunger value to be set
         */
        set(value: number): void;
    }

    /**
     * @returns An object that allows to manipulate player's exhaustion.
     * @deprecated Consider using {@link Player.getHunger} and
     * {@link Player.setHunger}.
     */
    function hunger(): PlayerHunger;

    /**
     * @returns Player's current hunger.
     */
    function getHunger(): number;

    /**
     * Sets player's hunger.
     * @param value hunger value to be set
     * @since 2.0.1b17 (not worked before)
     * @deprecated Client-side only, use {@link PlayerActor.setHunger} instead.
     */
    function setHunger(value: number): void;

    /**
     * Interface used to manipulate player's saturation.
     * @deprecated Consider using {@link Player.getSaturation} and
     * {@link Player.setSaturation}.
     */
    interface PlayerSaturation {
        /**
         * @returns Player's current saturation.
         */
        get(): number;

        /**
         * Sets player's saturation.
         * @param value saturation value to be set
         */
        set(value: number): void;
    }

    /**
     * @returns An object that allows to manipulate player's saturation.
     * @deprecated Consider using {@link Player.getSaturation} and
     * {@link Player.setSaturation}.
     */
    function saturation(): PlayerSaturation;

    /**
     * @returns Player's current saturation.
     */
    function getSaturation(): number;

    /**
     * Sets player's saturation.
     * @param value saturation value to be set
     * @since 2.0.1b17 (not worked before)
     * @deprecated Client-side only, use {@link PlayerActor.setSaturation} instead.
     */
    function setSaturation(value: number): void;

    /**
     * Interface used to manipulate player's health.
     * @deprecated Consider using {@link Player.getHealth} and
     * {@link Player.setHealth}.
     */
    interface PlayerHealth {
        /**
         * @returns Player's current health.
         */
        get(): number;

        /**
         * Sets player's health.
         * @param value health value to be set
         */
        set(value: number): void;
    }

    /**
     * @returns An object that allows to manipulate player's health.
     * @deprecated Consider using {@link Player.getHealth} and
     * {@link Player.setHealth}.
     */
    function health(): PlayerHealth;

    /**
     * @returns Player's current health.
     */
    function getHealth(): number;

    /**
     * Sets player's health.
     * @param value Health value to be set.
     * @deprecated Client-side only, use {@link Entity.healEntity}
     * and {@link Entity.damageEntity} instead.
     */
    function setHealth(value: number): void;

    /**
     * Interface used to manipulate player's score.
     * @deprecated Consider using {@link Player.getScore}.
     */
    interface PlayerScore {
        /**
         * @returns Player's current score.
         */
        get(): number;
    }

    /**
     * @returns An object that allows to manipulate player's score.
     * @deprecated Consider using {@link Player.getScore}.
     */
    function score(): PlayerScore;

    /**
     * @returns Player's current score.
     */
    function getScore(): number;

    /**
     * Overrides view zoom, to reset value call {@link Player.resetFov} to
     * prevent override (you should do it when leaving a world or a little later).
     * @param fov view zoom, can be any value in range [0, 360),
     * default zoom is `70`, values smaller means more closer look,
     * values higher means more further look, when is more than 180
     * view becomes flipped, which is kinda nice feature
     * @since 3.2.0b129 (broken starts with 3.0.0b124)
     */
    function setFov(fov: number): void;
    /**
     * Overrides view zoom, to reset value call {@link Player.resetFov} to
     * prevent override (you should do it when leaving a world or a little later).
     * @param fov view zoom, can be any value in range [0, 360),
     * default zoom is `70`, values smaller means more closer look,
     * values higher means more further look, when is more than 180
     * view becomes flipped, which is kinda nice feature
     * @param applyModifiers apply effect/beacon modifiers or not, `false` by default
     * @since 3.2.0b129
     */
    function setFov(fov: number, applyModifiers: boolean): void;
    /**
     * Returns FOV with or without modifiers, which can also be received via {@link Player.getFovModifier}.
     * @param applyModifiers apply effect/beacon modifiers or not, `false` by default
     * @since 3.2.0b129
     */
    function getFov(applyModifiers?: boolean): number;
    /**
     * @since 3.2.0b129
     */
    function getFovModifier(): number;
    /**
     * Resets view zoom to the initial value, should always be called
     * after overriding it.
     */
    function resetFov(): void;

    /**
     * @since 3.2.0b129
     */
    function getViewPerspective(): number;
    /**
     * Overrides view zoom, always call {@link Player.resetViewPerspective} to
     * prevent override (you should do it when leaving a world or a little later).
     * @param perspective view perspective, can be first person (`0`),
     * third person (`1`) or third person front (`2`)
     * @since 3.1.1b127
     */
    function setViewPerspective(perspective: number): void;
    /**
     * Resets view perspective to the initial value, should always be called
     * after overriding it.
     * @since 3.1.1b127
     */
    function resetViewPerspective(): void;

    /**
     * Sets player's camera to the specified entity.
     * @param entityUid entity uid
     */
    function setCameraEntity(entityUid: number): void;

    /**
     * Resets player's camera if it was previously set to another entity.
     */
    function resetCameraEntity(): void;

    /**
     * Sets some of the player's abilities. If the argument is of type
     * boolean, sets the ability as the boolean one, otherwise as numeric one.
     * @param ability ability name constant, should be
     * one of the {@link EPlayerAbility} constants
     * @param value the value to be set for the ability; can be either boolean
     * or number, depending on the ability
     * @since 2.0.3b33
     * @deprecated Client-side only, use {@link PlayerActor.setPlayerBooleanAbility}
     * and {@link PlayerActor.setPlayerFloatAbility} instead.
     */
    function setAbility(ability: string, value: boolean | number): void;

    /**
     * Gets one of the player's abilities in a form
     * of floating-point number.
     * @param ability ability name constant, should be
     * one of the {@link EPlayerAbility} constants
     * @returns Current value of the ability in a form
     * of floating-point number.
     * @since 2.0.3b33
     */
    function getFloatAbility(ability: string): number;

    /**
     * Gets one of the player's abilities in a boolean form.
     * @param ability ability name constant, should be
     * one of the {@link EPlayerAbility} constants
     * @returns Current value of the ability in a boolean form.
     * @since 2.0.3b33
     */
    function getBooleanAbility(ability: string): number;

}
