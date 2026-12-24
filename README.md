<!-- The banner and button are drawn by art/ in github.com/ZacharySF/ZacharySF. -->
<p align="center">
  <picture><source media="(max-width: 600px)" srcset="docs/assets/banner-phone.svg"><img src="docs/assets/banner.svg" width="100%" alt="ichor: a synthesizer that lives in a browser tab. A small map shows LFO 2 moving LFO 1, which moves the filter cutoff and the pulse width, beside an envelope moving the reverb mix. Below, four waves in dithered red, orange and pale gold, one for each kind of oscillator: a sawtooth for basic, a warped sine for FM, a pulsing one for AM and a dying string for pluck."></picture>
</p>

<p align="center">
  A synthesizer you don't have to install.<br>
  Two oscillators, a filter, a rack of effects, and knobs that can move by themselves.<br>
  Send someone the link and you're both playing the same one.
</p>

<p align="center">
  <a href="https://ichor.songseeker.cc/"><b>Play it</b></a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#under-the-hood">Under the hood</a> ·
  <a href="#run-it">Run it</a> ·
  <a href="#where-it-comes-from">Where it comes from</a> ·
  <a href="#reference">Reference</a>
</p>

## What it is

Most synths want an installer, a licence and an afternoon. ichor wants a browser tab. Play it with your computer keyboard or a MIDI keyboard, and everything you hear is being worked out as you play:

<img src="docs/screenshots/synth.webp" width="100%" alt="The whole synth on one black page with amber controls: oscillator 1 set to FM and oscillator 2 to a plucked string, a filter curve, an envelope with draggable points, a two-octave keyboard, an arpeggiator and the voice modes.">

<table>
  <tr>
    <td width="50%" valign="top"><img src="docs/screenshots/presets.webp" width="100%" alt="The preset cloud: hundreds of coloured dots joined into a star shape, a different colour for each kind of sound."><br><b>Start from a sound.</b> There are 471 presets in this cloud. Point at one to hear it, and click to keep it.</td>
    <td width="50%" valign="top"><img src="docs/screenshots/modulation.webp" width="100%" alt="The modulation drawer: LFO 1 as a sine wave at 4 Hz, a small envelope beside it, and one route sending LFO 1 to the filter cutoff at +30%."><br><b>Make it move.</b> Drag an LFO, a wave too slow to hear, onto almost any knob and the knob moves by itself.</td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="docs/screenshots/effects.webp" width="100%" alt="The effects drawer: distortion at 40% drive and a bitcrusher at 8 bits, each with its own knobs and an on switch."><br><b>Then ruin it, nicely.</b> Distortion, bitcrusher, chorus, delay and reverb, in that order.</td>
    <td width="50%" valign="top"><img src="docs/screenshots/strudel.webp" width="100%" alt="The Strudel drawer with three lines of code: the notes c3, eb3, g3 and bb3, played by ichor, with the cutoff following a sine wave."><br><b>Or write the part.</b> A few lines of <a href="https://strudel.cc">Strudel</a>, a language for playing music in code, play the sound you've just made.</td>
  </tr>
</table>

<p>
  <a href="https://ichor.songseeker.cc/"><picture><source media="(max-width: 600px)" srcset="docs/assets/play-phone.svg"><img src="docs/assets/play.svg" width="512" alt="Play ichor in your browser, nothing to install"></picture></a>
</p>

If you're new to synths, press _guide_: it has 15 short lessons.

<br>

## How it works

**Pick a sound.** Each of the two main oscillators can be a classic waveform, FM, AM or a plucked string (Karplus-Strong), and there's a sub oscillator and noise under them. Or start from a preset and change it.

**Shape it.** Drag the points on the filter and the envelope. Add glide, stack voices for a wider sound, or hold a chord and let the arpeggiator run.

**Make it move.** There are two LFOs and two extra envelopes. Drag one by its title and a cable follows your cursor; let go on a knob and it's connected. Every connection has its own amount, up or down, and the knob shows you where it is right now.

**Play it together.** Press _share_ and you get a link. Whoever opens it is editing the same patch as you, live.

<br>

## Under the hood

There's one patch, `audio.patch`, and everything goes through it: the knobs, MIDI, Strudel, the JSON editor and whoever else is in the session. Zod checks each change before the audio sees it.

Each change also says who made it, such as `ui`, `midi` or `remote`. That's what stops your own change from coming back from the other player and turning your knob again.

The sound is [Tone.js](https://tonejs.github.io) on the Web Audio API, all in your browser. The page is Svelte 5 and SvelteKit on Cloudflare Workers, and Durable Objects keep each shared session.

<br>

## Run it

It uses pnpm.

```sh
git clone https://github.com/ZacharySF/ichor.git
cd ichor
pnpm install
pnpm dev            # http://localhost:5173
```

<details>
<summary><b>Checking and building it</b></summary>

Generate the Cloudflare types first:

```sh
pnpm gen
pnpm check
pnpm build
pnpm preview        # the Cloudflare build, on your machine
```

The build checks that `worker-configuration.d.ts` matches `wrangler.jsonc`. If it says they're out of date, run `pnpm gen` again.

</details>

<br>

## Where it comes from

ichor is a group project, and its home is [on GitLab](https://gitlab.com/nunera/ichor). This repository mirrors it with the full commit history, so everyone's work stays under their own name. I'm one of the contributors, not the only author.

It's [MIT licensed](LICENSE), and the copyright is `nunera`'s.

<br>

## Reference

<details>
<summary><b>Layout</b></summary>

| Path                    | What                                                          |
| ----------------------- | ------------------------------------------------------------- |
| `src/lib/audio/`        | The synth engine, patch format, MIDI, modulation and sessions |
| `src/lib/ui/`           | Controls, drawers, keyboard and visualizers                   |
| `src/lib/server/`       | The Durable Objects                                           |
| `src/routes/`           | Pages and session endpoints                                   |
| `scripts/inject-do.mjs` | Adds the Durable Objects to the worker build                  |
| `wrangler.jsonc`        | Cloudflare bindings and deployment                            |

</details>

[`UPSTREAM_README.md`](UPSTREAM_README.md) is the GitLab project's own README, with every feature listed.
