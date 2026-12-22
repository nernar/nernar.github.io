declare namespace UpdatableScheduler {
    function isRawHandleAlive(handle: number): boolean;
    /**
     * @param tick_until default `-1`
     */
    function scheduleByRawHandle(handle: number, tick_at: number, tick_until?: number): void;
    /**
     * @param tick_until default `-1`
     */
    function setRecurringScheduleByRawHandle(handle: number, tick_at: number, tick_until?: number): void;
    function clearScheduleByRawHandle(handle: number): void;
    function createNewScope(name: string): UpdatableSchedulerScope;
    function getMainServerScope(): UpdatableSchedulerScope;
    function getMainClientScope(): UpdatableSchedulerScope;
    function createOnServer(object: ScriptableObject, function_: (...args: any[]) => any): UpdatableHandle;
    function createOnServer(objectOrFunction: Scriptable): UpdatableHandle;
    function createOnClient(object: ScriptableObject, function_: (...args: any[]) => any): UpdatableHandle;
    function createOnClient(objectOrFunction: Scriptable): UpdatableHandle;
    function destroyRawHandle(handle: number): boolean;
    function getByRawHandle(handle: number): any;
    function getScopeByRawHandle(handle: number): UpdatableSchedulerScope;
}
