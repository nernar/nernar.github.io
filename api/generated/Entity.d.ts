declare namespace Entity {
    function rideAnimal(mountUid: number, riderUid: number): void;
    function getRiding(riderUid: number): number;
    /**
     * @param index default `0`
     */
    function getRider(mountUid: number, index?: number): number;
    function getRiderCount(mountUid: number): number;
    function canRide(mountUid: number, riderUid: number): number;
    /**
     * @param exitFromRider default `true`
     */
    function stopRiding(riderUid: number, exitFromRider?: boolean): void;
    function getX(entity: number): number;
    function getY(entity: number): number;
    function getZ(entity: number): number;
    function setX(entity: number, x: number): void;
    function setY(entity: number, y: number): void;
    function setZ(entity: number, z: number): void;
    function getVelocityX(entity: number): number;
    function getVelocityY(entity: number): number;
    function getVelocityZ(entity: number): number;
    function setVelocityX(entity: number, x: number): void;
    function setVelocityY(entity: number, y: number): void;
    function setVelocityZ(entity: number, z: number): void;
}
