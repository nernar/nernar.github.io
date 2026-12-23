/**
 * @since 3.2.0b129
 */
declare namespace ActorComponentManager {
    function isValidEntity(uid: number): boolean;
    function writeRawData(uid: number, scope: string, data: any): boolean;
    function readRawData(uid: number, scope: string): any;
    function setImmutableValue(uid: number, scope: string, value: any): boolean;
    function getImmutableValue(uid: number, scope: string): any;
    function putComponent(uid: number, scope: string, comp: any): boolean;
    function getComponent(uid: number, scope: string): any;
    function destroyComponent(uid: number, scope: string): boolean;
    function clearData(uid: number, scope: string): boolean;
}
