# Varied controls

Interview v2 and v3 reuse the complete visitor split, questions, references, ratings and verified transactions in [interview-v1](../interview-v1/). Only the training controls differ. A seeded reservoir draws 512 utterances per category from separate eligible training conversations in the pinned editor corpus. Each control includes its source, session, turn, input digest and SOP reading. See `wireVM-webmeet/models/profiling/interview/select.py --varied` and the split manifest.
