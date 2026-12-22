declare class BlockStateEnumerator {
    public getDataRangeEnd(): number;
    public getTotalDataBits(): number;
    public getTotalVariants(): number;
    public getStateForData(data: number): BlockState;
    public forEachForScript(fn: (...args: any[]) => any): void;
}
