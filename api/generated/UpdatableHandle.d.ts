declare class UpdatableHandle {
    public constructor(handle: number);
    public getHandle(): number;
    public isAlive(): boolean;
    public schedule(tickIn: number, tickUntil?: number): UpdatableHandle;
    public setRecurringSchedule(tickIn: number, tickUntil?: number): UpdatableHandle;
    public clearSchedule(): UpdatableHandle;
    public getObject(): any;
    public getScope(): UpdatableSchedulerScope;
    public destroy(): boolean;
}
