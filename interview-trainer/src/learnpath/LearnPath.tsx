// Learn Path — страницы таба PATH для App.tsx (SECTIONS). Треки рендерятся
// по id из TRACKS, поэтому страницы работают при любом наполнении data.ts.
import Overview from "./Overview";
import TrackPage from "./TrackPage";

export const LpOverviewPage = () => <Overview />;
export const LpRnPage = () => <TrackPage trackId="rn" />;
export const LpHealthPage = () => <TrackPage trackId="health" />;
export const LpCareerPage = () => <TrackPage trackId="career" />;
