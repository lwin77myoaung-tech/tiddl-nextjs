

import type { FFmpeg } from '@ffmpeg/ffmpeg';
import { TidalTrack, TidalVideo, TidalCreditsEntry, TidalArtist, TidalLyrics } from '../types/tidal/tidal';

/** Adds track metadata and optional converts, WIP currently nor used 
Utilises browser-based ffmpeg, which is easy to implement and loads while a setLoading is displayed */

export const addTrackMetadata = async (
    trackData: Uint8Array,
    track: TidalTrack,
    ffmpeg: FFmpeg,
    inExtension: string,
    credits: TidalCreditsEntry[] = [],
    album_artist: TidalArtist | null = null,
    lyrics: TidalLyrics | undefined = undefined
): Promise<Blob> => {
    const inPath = `${track.id}.tmp${inExtension}`;
    await ffmpeg.writeFile(inPath, trackData);

    let params = ["-i", inPath];
    /* track, disc, album, artist, credits (inc 'type' mapping) */
    params.push(
        `-metadata`, `title=${track.title}`,
        `-metadata`, `track=${track.trackNumber}`,
        `-metadata`, `disc=${track.volumeNumber}`,
        `-metadata`, `album=${track.album.title}`,
        `-metadata`, `artist=${track.artists.map(a => a.name.trim()).join('; ')}`
    );

    credits.forEach(credit => { params.push(`-metadata`, `${credit.type.toUpperCase()}=${credit.contributors.map(c => c.name).join("; ")}`) });

    if (album_artist) {
        params.push(`-metadata`, `album_artist=${album_artist.name}`);
    } else if (track.artist) {
        params.push(`-metadata`, `album_artist=${track.artist.name}`);
    }
    if (track.streamStartDate) {
        const date = new Date(track.streamStartDate);
        params.push(`-metadata`, `date=${date.toISOString().split('T')[0]}`);
        params.push(`-metadata`, `year=${date.getFullYear()}`);
    }
    if (track.copyright) { params.push(`-metadata`, `copyright=${track.copyright}`) }
    if (track.isrc) { params.push(`-metadata`, `isrc=${track.isrc}`) }
    if (track.bpm) { params.push(`-metadata`, `bpm=${track.bpm}`) }
    if (lyrics) { params.push(`-metadata`, `lyrics=${lyrics.lyrics}`) }

    let outPath: string = `${track.id}${inExtension}`
    let blobType = inExtension === '.flac' ? 'audio/flac' : 'audio/mp4';

    if (track.audioQuality === 'HI_RES_LOSSLESS' && inExtension === '.flac') {
        outPath = `${track.id}.m4a`;
        blobType = 'audio/mp4';
    } else {
        params.push('-c', 'copy');
    }

    params.push(outPath);

    await ffmpeg.exec(params);
    await ffmpeg.deleteFile(inPath);
    const output: Uint8Array = await ffmpeg.readFile(outPath);
    await ffmpeg.deleteFile(outPath);
    return new Blob([output], { type: blobType });
};

export const addVideoMetadata = async (
    video: TidalVideo,
    videoData: Uint8Array,
    ffmpeg: FFmpeg
): Promise<Blob> => {
    const inPath = `${video.id}.tmp.mp4`;
    const outPath = `${video.id}.mp4`;
    await ffmpeg.writeFile(inPath, videoData);

    let params = [];
    params.push('-i', inPath);
    params.push(`-metadata`, `title=${video.title}`);
    if (video.trackNumber) { params.push(`-metadata`, `track=${video.trackNumber}`) }
    if (video.volumeNumber) { params.push(`-metadata`, `disc=${video.volumeNumber}`) }
    if (video.album) {
        params.push(`-metadata`, `album=${video.album.title}`);
    }
    params.push(`-metadata`, `artist=${video.artists.map(a => a.name.trim()).join("; ")}`);
    if (video.artist) { params.push(`-metadata`, `album_artist=${video.artist.name}`) }
    if (video.streamStartDate) { params.push(`-metadata`, `date=${new Date(video.streamStartDate).toISOString().split('T')[0]}`) }

    params.push('-c', 'copy');
    params.push(outPath)
    await ffmpeg.exec(params);
    await ffmpeg.deleteFile(inPath);
    const output: Uint8Array = await ffmpeg.readFile(outPath);
    await ffmpeg.deleteFile(outPath);
    return new Blob([output], { type: 'video/mp4' });
};
