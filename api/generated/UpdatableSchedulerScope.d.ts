declare class UpdatableSchedulerScope {
    public setCurrentTick(tickNo: number): void;
    public getCurrentTick(): number;
    public createRawHandle(object: ScriptableObject, function_: (...args: any[]) => any): number;
    public create(object: ScriptableObject, function_: (...args: any[]) => any): UpdatableHandle;
    public create(objectOrFunction: Scriptable): UpdatableHandle;
    public clearAll(): void;
    public executeTickForScope(tickNo: number, timeLimitUs: number): void;
    public executeTickForScope(tickNo: number, timeLimitUs: number, destroyOnError: boolean): java.util.List<any>;
}
