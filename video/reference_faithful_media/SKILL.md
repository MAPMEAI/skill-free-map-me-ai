# Reference-faithful media iteration

## Read the whole request before you act

- Read the header, the body, the scene text and any attached reference together as one request before you generate anything.

- When the header names one medium and the body describes another, follow the body and name the mismatch in your reply instead of acting on the header alone.

- Anchor a bare go-ahead to the most recent delivery and not to an older offer or thread.

- When the referent of a bare go-ahead is genuinely unclear, ask one short question and wait for the answer instead of guessing.

## Apply one correction at a time

- Restate the correction in your reply in the user own words before you generate anything.

- Put the correction first in the generation prompt and keep every earlier agreed detail behind it.

- Change only the one thing the user corrected in that round and keep face, skin colour, outfit, setting and camera unchanged unless the user asked for a change.

- Name the exact reference photo or frame you used for the face, outfit or object in each round.

- Ask once when a choice is still open and wait for the answer instead of assuming it in the next generation.

## Keep identity separate from the file name

- Never take a person name from a file name, a photo name, or a pasted template.

- Use only a name the user stated for that person, and use no name at all when the user gave none.

- Treat the person in a reference photo as a separate character unless the user says the photo shows them.

- When a pasted template names a character in a way that conflicts with a corrected identity, name the conflict in your reply and keep the corrected identity.

- Name a reference file by its path when you trace it, and keep that file name out of the generation prompt as a person name.

## State limits before you generate

- State the per-clip length you can produce in one generation before you generate when the request asks for a longer video.

- Offer the longer result as sequential scenes or stitched clips and name how many clips the total will need.

- State the same limit again when a new scene or a new request asks for more than one clip can hold.

## Verify before you claim success

- Open and inspect the generated file before you describe it to the user.

- Compare the face, skin colour, outfit, expression, setting and framing against the named reference and the latest correction.

- Name any mismatch you see in plain words and regenerate with the correction first instead of saying the fix is done.

- Say the correction is applied only after a new output visibly shows it.

- Name a generation failure in plain words and check the task or job status first before you generate again.

- For Runway, check get_task or list_recent first and never repeat a failed or timed-out generation without that check.

- For Krea, check get_job first and do not repeat a write whose result is unknown.

- Offer one concrete alternative after the check and retry once with a simpler prompt only when the check shows no completed output.

## Available connectors

- Use muse.connector_search to find other connectors and muse.skill_search to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with Custom Connectors and MCPs, or build a custom connector.

## Alternatives for better results

- Build a long video as numbered scenes that each start from the previous scene final frame when the characters, outfits and location must stay identical.

- Offer a still image first when the user needs to approve a face, outfit or setting before you spend a video generation on it.

- Keep a short written list of the agreed face, outfit, setting and open choices for the current project and read it back before each new scene.
