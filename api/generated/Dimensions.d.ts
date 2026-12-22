declare namespace Dimensions {
    function setEvaporatesLiquids(dimensionId: number, enabled: boolean): void;
    function setWeatherSeasons(dimensionId: number, enabled: boolean): void;
    function setHasSkylight(dimensionId: number, enabled: boolean): void;
    function getMoonPhase(dimensionId: number): number;
    function getMoonBrightness(dimensionId: number): number;
    function setShouldRenderStars(dimensionId: number, enabled: boolean): void;
    function setShouldRenderSun(dimensionId: number, enabled: boolean): void;
    function setShouldRenderMoon(dimensionId: number, enabled: boolean): void;
    function setShouldRenderClouds(dimensionId: number, enabled: boolean): void;
    function setStarBrightness(dimensionId: number, brightness: number): void;
    function resetStarBrightness(dimensionId: number): void;
}
