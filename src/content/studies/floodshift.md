---
name: FloodShift
subject: Flood mapping during unseen events
status: Ongoing
summary: I plan to test whether elevation and slope improve satellite radar flood maps for events the model hasn’t seen.
overview: I plan to test whether terrain improves radar flood maps for new events and whether predicted flood probabilities match how often flooding appears in the reference maps.
---

Do elevation and slope improve Sentinel-1 flood maps when the model encounters a flood it hasn’t seen before?

A model might recognise features shared by nearby images of the same flood. I want to know how well it maps a different event. That’s why I plan to keep every image from each test event out of model development.

## What I’m checking now

I’m checking whether radar images from before and during a flood line up with each other and with the terrain data. A shift between layers could pair a radar observation with the elevation of a different location. My work is still at this diagnostic stage.

## How I plan to compare the maps

I plan to use Sentinel-1 radar observations from the GEOID-Flood dataset. I’ll compare a model using radar alone with one that also uses elevation and slope. I’ll test both on the same withheld events.

## How reliable are the probabilities?

Map accuracy tells me how well the mapped flood extent agrees with a reference map. Probability reliability asks a different question. Among locations assigned a similar chance of flooding, how often does the reference map show flooding?

I want to check both measures for each event. A better outline of the flooded area alone wouldn’t tell me whether to trust the probabilities.
