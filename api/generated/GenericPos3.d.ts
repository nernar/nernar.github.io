declare class GenericPos3 {
    public x: number;
    public y: number;
    public z: number;
    public side: number;
    public vec: GenericPos3;
    public relative: GenericPos3;
    public constructor(x: number, y: number, z: number, side?: number);
    public makeRelativePos(): GenericPos3;
    public static makeWithSideAndRelative(x: number, y: number, z: number, side: number): GenericPos3;
    public static parse(o: any, nullable: boolean): GenericPos3;
    public toScriptableObject(): any;
}
