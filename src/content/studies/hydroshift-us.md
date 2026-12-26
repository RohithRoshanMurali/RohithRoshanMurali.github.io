---
name: HydroShift-US
subject: Streamflow in unseen catchments
status: Completed
summary: I compared two rainfall datasets for next-day river flow using historical records from catchments I kept out of model development. At high flows, I couldn’t tell which dataset worked better for XGBoost or the LSTM.
overview: I tested next-day river flow predictions in US catchments I kept out of model development. All three models had lower mean absolute error with Daymet overall. At high flows, the comparison was inconclusive for XGBoost and the LSTM.
---

Rainfall estimates for the same place and day can differ. In this independent study, I asked how much the choice of rainfall dataset mattered when predicting the next day’s river flow in a new catchment.

## How I tested a new catchment

I developed the models on one set of catchments and kept a separate set for the final test. I used weather records dated to the preceding 90 days, along with each catchment’s mean elevation and slope, to predict flow. I switched the rainfall input between Daymet and PARDIG-LR while keeping the other inputs the same.

I compared Ridge regression, XGBoost and a regional LSTM. I locked the predictions before scoring them against USGS streamflow observations. For each comparison, I used the same catchments and dates for both rainfall inputs.

## What changed at high flows?

Across all matched days, each model had a lower mean absolute error with Daymet. This measures how far predictions fell from observed flow on average, whether they were too high or too low. I gave each catchment equal weight.

I then looked at high-flow days within the same test. For both XGBoost and the LSTM, the uncertainty interval for the difference in error included zero. I couldn’t establish which rainfall input was better at high flows. The inputs might still differ.

## Why the timing matters

I matched historical records by their date labels. I couldn’t verify the exact observation windows for the weather data in CAMELS-US. PARDIG-LR reconstructs rainfall using atmospheric and satellite information that can extend beyond the time shown on an estimate.

I’d need to verify which observations were available at the time of prediction before using this comparison to judge live forecasts.
