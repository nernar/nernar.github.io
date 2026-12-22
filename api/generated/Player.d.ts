declare namespace Player {
    function wantsMove(): boolean;
    function getMoveInputVectorX(): number;
    function getMoveInputVectorY(): number;
    function getMoveInputVectorZ(): number;
    /**
     * @param applyModifiers default `false`
     */
    function getFov(applyModifiers?: boolean): number;
    function getFovModifier(): number;
    /**
     * @param applyModifiers default `false`
     */
    function setFov(fov: number, applyModifiers?: boolean): void;
    function resetFov(): void;
    function getViewPerspective(): number;
    function setViewPerspective(perspective: number): void;
    function resetViewPerspective(): void;
    function getX(): number;
    function getY(): number;
    function getZ(): number;
    function setX(x: number): void;
    function setY(y: number): void;
    function setZ(z: number): void;
    function getVelocityX(): number;
    function getVelocityY(): number;
    function getVelocityZ(): number;
    function setVelocityX(x: number): void;
    function setVelocityY(y: number): void;
    function setVelocityZ(z: number): void;
    function getMoveInputVector(): GenericPos3;
}
