declare class ItemInstance {
    public id: number;
    public count: number;
    public data: number;
    public extra: Nullable<ItemExtraData>;
    public constructor(id: number, count: number, data: number, extra?: Nullable<ItemExtraData>);
    public constructor(rhs?: Nullable<ItemInstance>);
    public constructor(scriptable: Scriptable);
    public setItem(id: number, count: number, data: number): void;
    public static parse(obj: any, nullable: boolean): ItemInstance;
    public asJson(): JSONObject;
    public isEmpty(): boolean;
    public getExtraPtr(): number;
    public getMaxStackSize(): number;
    public getMaxDamage(): number;
    public getItemName(): string;
    public isGlint(): boolean;
    public getItemModel(): NativeItemModel;
}
