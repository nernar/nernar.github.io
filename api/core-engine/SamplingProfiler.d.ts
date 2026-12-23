/**
 * @since 3.2.0b129
 */
declare class SamplingProfiler {
    public constructor();
    public addCurrentThread(name: string): void;
    public setSamplingDelayNs(samplingDelayNs: number): void;
    public setSamplingRate(samplesPerSec: number): void;
    public setActive(newActive: boolean): void;
    public setRecording(recording: boolean): void;
    public activateAndRecord(): void;
    public stopAndDeactivate(): void;
    public setCfgSkipEmptySamples(cfgSkipEmptySamples: boolean): void;
    public setCfgFilterFrames(cfgFilterFrames: boolean): void;
    public setCfgGroupFunctions(cfgGroupFunctions: boolean): void;
    public setCfgShortenPackageNames(cfgShortenPackageNames: boolean): void;
    public setCfgAnnotateRootTime(cfgAnnotateRootTime: boolean): void;
    public toStatInfoStr(): string;
    public toFoldedStacksStr(): string;
    public static writeStrDataToDefaultPerfFile(data: string, name?: string): void;
}
