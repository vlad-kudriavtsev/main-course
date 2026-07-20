import { useEffect, useState } from "react";
import { getTracks, type GetTrackDetailOutput } from "../dal/api";

export function useTracks() {
    const [tracks, setTracks] = useState<Array<GetTrackDetailOutput> | null>(null);

    useEffect(() => {
        getTracks().then(json => setTracks(json.data))
    }, [])

    return { tracks }
}