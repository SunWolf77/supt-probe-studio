# Domain Catalogue

Published measurements, null controls, pending slots, and live surrogates on the same floor map.
Paper values and independent runs labeled separately — claim hygiene from Zeta Anchor §4.

## Constants

- Vacuum floor (published): 3.6125
- |U| (published): 0.0269
- Recompute d_ij: 3.6184
- α: 0.01 (frozen 2025-01-20)
- Branch for floor: alternate (geometric |U|)

## Database

Import: csv/supt_domain_catalogue.csv
Schema: templates/04_database_property_schema.md

## Views

1. Floor map — sort d_ij
2. By claim — board
3. Runnable only
4. Nulls
5. Pending

## How to read

- Anchor / measured — paper or recompute
- Surrogate / live — browser generators, not Odlyzko/OEIS
- Null controls — must stay nulls for hits to count
- Pending — honest empty slots
