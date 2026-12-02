# Hosted vs. Local: A Practical AREC Comparison

## Overview

This experiment compares Clipy's hosted and local recording workflows by reproducing the same real-world UI bug and evaluating whether their generated ARECs provide sufficient context for an AI coding agent to identify the issue.

Both recordings were created on Windows and evaluated using the same AI agent and prompt.

## Bug under test

- **Application:** [Campus Matrix](https://campusmatrix.onrender.com/)
- **Affected route:** `/auth/signup`
- **Affected page:** [Sign-up page](https://campusmatrix.onrender.com/auth/signup)
- **Bug:** Inconsistent dark-mode application on the sign-up page.

### Steps to reproduce

1. Open the Campus Matrix sign-up page.
2. Ensure the Light theme is active.
3. Open the theme selector in the navigation bar.
4. Select Dark mode.
5. Observe the navigation bar and sign-up form.

**Expected behaviour:** The entire page adapts to the dark theme while maintaining readable form labels and consistent styling.

**Actual behaviour:** The navigation bar changes colour, but the sign-up form does not adapt correctly. Form labels become difficult to read.

## 1. Hosted workflow

### Steps

1. Download the Clipy Windows application from [clipy.online/download](https://clipy.online/download).
2. Create a free trial account and sign in.
3. Start a screen recording with microphone narration.
4. Reproduce the bug while explaining the expected and actual behaviour.
5. Stop the recording and wait for hosted processing to complete.
6. Open the generated share link and its corresponding AREC link.

**Recording:** [Watch recording](https://clipy.online/video/tkwrnf8y23do)

**AREC:** [Hosted agent context](https://clipy.online/video/tkwrnf8y23do.arec)

### Retrieving the AREC

```powershell
cd "$env:USERPROFILE\Downloads"

curl.exe -L -H "Accept: text/markdown" "https://clipy.online/video/tkwrnf8y23do.arec" -o hosted.arec
```

### Observed timings

- Time to first AREC: approximately 7 minutes, from initial setup to a usable AREC.
- Recording duration: approximately 74 seconds.
- Post-recording processing: approximately 1 minute.

These timings are estimates rather than instrumented benchmarks.

## 2. Local workflow

### Prerequisites

- Node.js 20.19 or later
- FFmpeg
- Chrome or another compatible browser

### Installation

```powershell
npm i -g @clipy/cli
clipy models download english-fast
clipy speech install
```

Clipy CLI version used: `0.21.0`.

### Native recording attempt

The following command was attempted:

```powershell
clipy record --local --mic --max 120
```

However, FFmpeg stopped before recording began with the following error:

```text
Option thread_queue_size cannot be applied to input url desktop.
Error parsing options for input file desktop.
Error opening input files: Invalid argument
```

The exact cause was not investigated further.

### Alternative recording method

[Screen Recorder](https://screen-recorder.com/), a browser-based screen recorder using screen sharing, was used as an alternative capture method.

1. Open [screen-recorder.com](https://screen-recorder.com/).
2. Start a screen recording with microphone narration.
3. Reproduce the same Campus Matrix bug using the steps described above.
4. Stop the recording and save the video as `campus-matrix-bug.mp4`.
5. Open a terminal in the directory containing the downloaded video.
6. Import the recording using Clipy's local import workflow:

```powershell
clipy context import campus-matrix-bug.mp4 --local
```

The CLI successfully generated an AREC and reported:

```text
Done: 3 screenshots, 15 transcript segments.
Nothing was uploaded.
```

The generated AREC and its associated assets were stored in the local Clipy recordings directory.

### Observed timings

- Time to first AREC: approximately 7–9 minutes, based on an adjusted estimate.
- Recording duration: 73.418 seconds, according to AREC metadata.
- Import processing time: not measured separately.

The local timing includes setup and troubleshooting, but was adjusted to account for time spent on external recording. Therefore, it is not directly comparable to the hosted timing.

These estimates should not be used to draw conclusions about the relative processing speed of the two workflows.

## 3. Evidence comparison

The references in the following table correspond to section headings in the respective AREC documents. Both ARECs are provided as supporting evidence with the pull request.

| Evidence | Hosted | Local |
|---|---|---|
| AREC specification | 1.4 (`Metadata`) | 1.4 (`Metadata`) |
| Transcript | 23 timestamped entries (`Transcript`) | 15 timestamped segments (`Transcript`) |
| Generated summary | Present (`Summary`) | Absent (`Summary`) |
| Intent classification | Classified as a bug report (`Intent`) | Not classified (`Intent`) |
| Selected key moments | 17 indexed moments (`Key moments`) | No selected moments; three overview samples (`Key moments`) |
| Screenshots | 16 linked frames (`Key moments`) | Three evenly spaced frames (`Key moments`) |
| Cropped screenshots | 16 linked detail crops (`Key moments`) | No crops listed (`Key moments`) |
| Cursor telemetry | Present, including normalized coordinates (`Interaction timeline`) | Not captured (`Interactions`) |
| Click data | 15 reported click events (`Interaction timeline`) | Not captured (`Interactions`) |
| Pointer dwell data | 12 derived dwell events (`Interaction timeline`) | Not captured (`Interactions`) |
| Navigation data | Not captured (`Capture gaps`) | No interaction sidecar (`Capture gaps`) |
| Browser diagnostics | Not captured (`Capture gaps`) | Not captured (`Capture gaps`) |
| Fix checklist | Present (`Fix checklist`) | Not provided (`Summary`, `Intent`) |
| Implementation plan | Present (`Suggested implementation plan`) | Not provided (`Summary`, `Intent`) |
| Access | Public hosted URL (`Metadata`) | Local file with relative asset paths (`Metadata`, `How to use this recording`) |
| Data leaving the machine | Video, transcript, screenshots, generated summary and interaction evidence available through hosted links (`Metadata`, `Transcript`, `Summary`, `Interaction timeline`, `Key moments`) | No upload reported during Clipy processing (`Evidence boundaries`) |

### Evidence limitations

The hosted recording contains substantially richer structured context, including interaction events, selected moments and cropped screenshots.

However, the local recording was imported from an external screen recorder without an interaction sidecar or a configured model provider. Its missing interaction evidence should not be interpreted as a limitation of every local Clipy recording workflow.

Both recordings contain transcription errors. The local transcript appears more coherent in this example, although transcription accuracy was not formally measured against the original audio.

The comparison reflects the specific capture and processing configurations used in this experiment rather than the full capabilities of either workflow.

## 4. AI agent evaluation

Both ARECs were evaluated using ChatGPT GPT-5.6 Terra Codex, with access to their associated visual evidence.

The same prompt was used for both recordings:

> what is the bug and where does it happen?

### Hosted response

> The dark-mode toggle only updates the navigation bar, not the sign-up form.
>
> It happens on the `/sign-up` page immediately after selecting Dark Mode (around 0:12). The form’s text/fields retain incompatible light-theme styling and become unreadable—clearly shown around 0:24 and 0:53.

### Local response

> The bug is a broken dark-theme implementation on the **Campus Matrix Sign up page**.
>
> At **00:00:39.760**, selecting **Dark** changes the navbar to dark, but the sign-up form stays light. Its field labels become effectively invisible (light/white text on the white form), making the form unreadable.
>
> Location: **top navigation theme selector → Sign up page form**.

### Evaluation

| Criterion | Hosted | Local |
|---|---|---|
| Correct bug identification | Yes | Yes |
| Correct affected page | Yes | Yes |
| Correct triggering action | Yes | Yes |
| Correct visual symptom | Yes | Yes |
| Timestamp references | Present | Present |
| Exact route | Incorrect (`/sign-up`) | Not specified |
| Application name | Not specified | Campus Matrix |

Both responses correctly identified the primary bug.

The hosted response provided multiple timestamps but incorrectly stated the exact route. The local response identified the application and described the apparent contrast problem more specifically.

Neither response established the code-level root cause, which was outside the scope of the prompt.

Although both agents had access to visual evidence, actual image inspection was not independently verified.

## 5. Privacy and data handling

### Hosted workflow

The hosted workflow uploaded the recording for hosted processing and generated a publicly accessible share link and AREC.

The resulting hosted evidence included:

- Video and timestamped transcript.
- Generated summary and intent classification.
- Screenshots and cropped detail images.
- Cursor, click and pointer dwell evidence.
- Generated fix checklist and implementation plan.

These observations establish what was available remotely, rather than an exhaustive account of network transmissions.

### Local workflow

The local CLI reported that no recording data was uploaded during local processing. The AREC's `Evidence boundaries` section also states that video, audio, screenshots and interaction evidence remain on the machine.

This was not independently verified through network monitoring.

The external screen recorder's data handling was not independently verified. The local privacy observations therefore apply specifically to Clipy's local import and processing stage, rather than the entire recording workflow.

Local Clipy processing should also be distinguished from the subsequent AI agent evaluation. Providing local recording evidence to a cloud-based AI agent may transmit that evidence to the AI provider.

## 6. Which one should I use?

**Use hosted when:**

- You want a shareable recording link.
- You need richer structured context for an AI agent.
- You want generated summaries, selected moments and interaction evidence similar to those observed in this experiment.

**Use local when:**

- You want to avoid uploading recordings to Clipy.
- You need to retain control over recording files.
- A transcript and screenshots provide sufficient context for the task.

### Conclusion for the Campus Matrix experiment

For that sign-up-page bug, both workflows provided enough evidence for successful identification. The additional hosted context did not produce a substantially more accurate diagnosis.

That experiment covers one bug and two specific capture configurations. It does not establish that either workflow is universally superior.

## Additional case study: sorting four synthetic orders

This is a separate experiment from the Campus Matrix case above. It uses the same deliberately broken, four-row page in both workflows; it does not revise the older Windows results. The page is included as [`orders.html`](assets/t01-case-study/orders.html). Starting order is `$25, $9, $100, $12`. **Customer A–Z** is a working control. **Lowest total first** should produce `$9, $12, $25, $100`, but the demonstration page produces `$100, $12, $25, $9`. The defect is intentional test content, not a reported Clipy or third-party product bug.

### Reproduce the case

Serve the fixture on loopback and open it in the browser that will be recorded:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs/assets/t01-case-study
```

Open `http://127.0.0.1:8000/orders.html` at 100% zoom with all four rows visible. Begin on **Received**, click **Customer A–Z**, then click **Lowest total first**. Leave the result visible long enough to inspect it, then click **Received** again. Both recordings use this same page and control sequence. The local take followed its prepared narration; the hosted transcript only records the opening lines, so matching narration for the later actions cannot be verified. The four orders and customer names are synthetic.

For a native local capture, the relevant commands were:

```bash
OUT="$HOME/clipy-t01"
mkdir -p "$OUT/local"
clipy doctor --local --json
clipy record --local --mic --max 120 --out "$OUT/local" --title "Dispatch desk" --json
```

The local test used Clipy CLI 0.21.0, Node 22.19.0, Ubuntu 24.04.5 under WSL2, Chrome for Testing 148.0.7778.96, a 1280 × 720 X11 display (1279 × 663 browser viewport) and synthetic narration played through a private PulseAudio monitor. FFmpeg was `/usr/bin/ffmpeg`; the host's 6.1.1-3ubuntu5 version was checked during evidence review, not separately captured at record time. Its complete review bundle is in [`local/recording.arec`](assets/t01-case-study/local/recording.arec), with the MP4, transcript, metadata, status, cursor sidecar and referenced frames beside it. The copied status file replaces only the original absolute workspace path with `recording.arec`.

The hosted share is [the Dispatch Deck recording](https://clipy.online/video/o7i42gxcyg2f); its [AREC context](https://clipy.online/video/o7i42gxcyg2f.arec) is public and requires no login to read. The AREC identifies itself as spec 1.4, recorded 2026-12-02, 1:22, processing ready. Its [public JSON metadata](https://clipy.online/video/o7i42gxcyg2f.json) rounds the duration to 82 s and gives `createdAt: 2026-12-02T18:56:12.396Z`; the field's timing boundary is not documented, so it is not used as a start/stop measurement. An independent `ffprobe` of the share page's MP4 URL measured 81.617 s of H.264 video at 1478 × 720, plus an AAC stereo track. The share does not identify the OS, browser, capture client version, microphone device, or a setup/stop receipt. Those values are unavailable; the visible Clipy toolbar does not establish them.

### Timing and the visible effect

These durations use different boundaries, so they are not a speed ranking.

| Measurement | Hosted | Local |
| --- | --- | --- |
| Setup | No receipt or setup timestamps supplied | CLI install 2.257 s; model download 25.062 s and speech-engine install 2.531 s ran concurrently. Node, Chrome, Xvfb and FFmpeg were already installed. |
| Recorded video | 81.617 s from the public MP4 probe; the AREC rounds this to 1:22 | 73.467 s encoded video; the recorder-ready-to-Stop interval was 72.000 s |
| Stop to usable AREC and all selected frames | Not available; the AREC was ready when retrieved, but no processing timestamp was supplied | At most 3.606 s from the recorded Stop request until the AREC and all three JPEGs were readable; checks did not continuously poll readiness |

The click timestamp marks an input, not necessarily the first frame showing its effect. In the hosted AREC's **Interaction timeline**, the **Lowest total first** click is at 35.426 s. Its linked 35.426 s key-moment frame still shows **Customer A–Z** selected and the previous alphabetical order. Decoding the public video shows the last prior-state frame at 35.505267 s and the first frame with the new selection and wrong order at 35.539233 s. The later 59.819 s frame is linked under the AREC's 0:54 pointer-rest moment; it again shows `$100, $12, $25, $9`. Thus the later frame time is not the moment's 54.302 s event start.

![Hosted click moment at 35.426 s: the pointer is on Lowest total first, while Customer A–Z remains selected and the old alphabetical order is still visible.](https://cdn.clipy.online/key-moments/2f0e64cc-e46d-4273-b173-57c08652a061/35426-863e3d5d-5899-4017-a7b5-b3289af1ae0c.jpg)

![Hosted frame at 59.819 s: Lowest total first is selected and the totals are ordered $100, $12, $25, $9.](https://cdn.clipy.online/key-moments/2f0e64cc-e46d-4273-b173-57c08652a061/59819-655b706d-c8a1-4881-8d1f-173207c8d67a.jpg)

For local capture, the click and its selected screenshot are at 32.795 s; that frame also shows the previous customer sort. The included [`local-transition.png`](assets/t01-case-study/local-transition.png) compares the last prior-order frame at 35.133333 s with the first wrong-order frame at 35.166667 s. The 60.809 s AREC screenshot, selected at the later **Received** click, still shows the wrong totals order before that new click takes effect. The local first changed frame is 2.372 s after the **Lowest total first** click; the hosted first changed frame is 0.113 s after its click. These are observations from the decoded recordings, not controlled latency measurements across platforms. This is a useful reason to inspect a short section of the video when the question is *when did the page change?*; a screenshot selected for the click can accurately show the input while still preceding the UI update.

![Local click frame at 32.795 s: Customer A–Z is still selected and the alphabetical order remains visible.](assets/t01-case-study/local/frames/000000032795.jpg)

![Local later frame at 60.809 s: Lowest total first remains selected and the incorrect totals order is visible while Received is being clicked.](assets/t01-case-study/local/frames/000000060809.jpg)

### Evidence comparison

The references point to the actual AREC sections; image links open the recorded frames. The hosted frame URLs are public. The local AREC and its small synthetic review bundle are included in this repository; the full recording is only 1.7 MB.

The hosted AREC's **Transcript** contains these four segments:

```text
8.24–9.92 s   I am looking forward to open.
12.32–13.20 s Dispatch deck each
14.00–17.44 s and order number. customer, a total. will try to
18.56–18.88 s tting buttons.
```

There is no hosted transcript for the sort click or later result. Its **Summary** says, “The speaker discusses the process of opening and managing orders within the dispatch deck interface,” then gives only generic bullets about opening the deck, its columns and the controls. **Intent** classifies the clip as `walkthrough tutorial`; its extracted request list is empty and its implementation plan is unavailable. The hosted **Key moments** has full frames at 12.300, 14.000, 21.993, 35.426, 59.819, 63.537, 75.717 and 81.477 s, with six crops at 21.993, 35.426, 59.819, 63.537, 75.717 and 81.477 s.

The local **Transcript** contains five segments. The relevant one spans 33.260–41.260 s: “Now I choose the lowest total first, I want to find the least expensive order. compompare the amounts from the top row to the bottom row.” The transcript has recognition errors; this is not a formal speech-accuracy test.

| Evidence | Hosted recording | Local recording |
| --- | --- | --- |
| Transcript | Four segments / 20 words, from 8.24 to 18.88 s ([`Transcript`](https://clipy.online/video/o7i42gxcyg2f.arec#transcript)). It is garbled and contains no narration after 18.88 s. The frame at 35.426 s displays “Your microphone was disconnected. The rest of this recording has no mic audio.” | Five segments, 1.900–65.980 s ([`Transcript`](assets/t01-case-study/local/recording.arec#transcript)). The narration names the sorting action, with some recognition errors; no formal word-error scoring was done. |
| Summary and intent | Generic summary; `walkthrough tutorial`, no extracted request and no implementation plan ([`Summary`](https://clipy.online/video/o7i42gxcyg2f.arec#summary), [`Intent`](https://clipy.online/video/o7i42gxcyg2f.arec#intent), [`Agent brief`](https://clipy.online/video/o7i42gxcyg2f.arec#agent-brief)) | No generated summary or intent classification. The AREC reports rules-based moment selection and no model provider ([`Summary`](assets/t01-case-study/local/recording.arec#summary), [`Intent`](assets/t01-case-study/local/recording.arec#intent), [`Evidence boundaries`](assets/t01-case-study/local/recording.arec#evidence-boundaries)). |
| Moments and frames | Eight selected moments, eight full frames and six crops ([`Key moments`](https://clipy.online/video/o7i42gxcyg2f.arec#key-moments); frame times are listed above). The click frame is at 35.426 s; the later wrong-result frame is at 59.819 s under the 0:54 dwell moment. | Three click moments and three screenshots ([`Key moments`](assets/t01-case-study/local/recording.arec#key-moments)). The click frame at 32.795 s shows the old sort; the later 60.809 s frame shows the wrong result. The included MP4 supports frame-by-frame inspection. |
| Cursor and clicks | Cursor present; timeline returns 10 of 74 events, including four clicks, five dwells and one scroll; 64 pointer samples are omitted. Navigation is absent and semantic targets are partial ([`Interaction timeline`](https://clipy.online/video/o7i42gxcyg2f.arec#interaction-timeline)). | A local cursor sidecar contains 10 events, including the three X11 clicks. No browser navigation or diagnostics were recorded ([`Interactions`](assets/t01-case-study/local/recording.arec#interactions), [`Capture gaps`](assets/t01-case-study/local/recording.arec#capture-gaps)). |
| Browser diagnostics | Absent; the AREC explicitly says that no console or network logs were saved ([`Capture gaps`](https://clipy.online/video/o7i42gxcyg2f.arec#capture-gaps)). | Not captured ([`Capture gaps`](assets/t01-case-study/local/recording.arec#capture-gaps)). |
| What left the capture machine | The recording is public at the hosted share and its AREC. The AREC's declared interaction privacy fields say URLs, typed values, request bodies, headers and cookies were not captured ([`Interaction timeline`](https://clipy.online/video/o7i42gxcyg2f.arec#interaction-timeline)). No network traffic was independently monitored. | Clipy's local AREC says nothing was uploaded during local processing ([`Evidence boundaries`](assets/t01-case-study/local/recording.arec#evidence-boundaries)); that statement was not independently checked with network monitoring. The local AREC text and its three selected JPEGs were supplied to cloud Codex for evaluation. This contribution includes the synthetic evidence bundle; the local video/audio was not opened by that evaluation. |

### Blind Codex evaluation

Each recording was evaluated in a fresh, read-only Codex session using `gpt-6.2-astra`, high reasoning effort, and the exact prompt:

> what is the bug and where does it happen?

Each session was instructed to use only its own AREC and associated evidence—not the fixture source, the other answer or this comparison. The hosted evaluator received a local copy of the public AREC with only its 14 CDN image URLs rewritten as relative paths; the original public AREC was retained, and each evaluation JPEG matched its corresponding download by SHA-256. The traces show the local session read its AREC and successfully opened all three selected screenshots; the hosted session read its AREC and successfully opened all eight full key-moment frames (not the six crops or the video). The hosted evaluation folder contained the AREC and all 14 associated JPEGs: eight full frames and six crops. The local MP4 was present beside its AREC but the trace shows it was not opened.

Both responses correctly placed the issue on **Dispatch desk → Orders → Open orders**, identified **Lowest total first**, and reported `$100, $12, $25, $9` instead of ascending numeric totals. The local response cited the 60.809 s image; the hosted response cited its 35.426 s click image and 59.819 s result image. Neither session saw the decoded intervening video frames, so neither identified the first visible change at 35.166667 s local or 35.539233 s hosted. Both suggested a string comparison as a *possible* cause; the recording shows the output, not the page's implementation, so that cause remains an inference.

### What this case supports

In this one paired case, both ARECs gave Codex enough visual context to find the sorting failure. The hosted AREC supplied a summary, click/dwell events and cropped images, but by the triggering click its visible warning said the microphone was disconnected; the selected click frame showed the prior state. The local AREC had no generated summary or browser diagnostics, but its synthetic narration covered the action and its bundled video made the short transition verifiable. Use interaction timestamps to locate an input, then inspect a later frame—or the video itself—to confirm its visible result. This case does not establish that hosted or local recording is generally faster or better.

The hosted recording was already public. The local repository evidence contains the synthetic order page and a recording with synthetic narration; publishing those files with this contribution is distinct from local Clipy processing and from the later cloud Codex evaluation. No network monitoring was performed for either recording.
