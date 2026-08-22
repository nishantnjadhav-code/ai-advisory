                    FARMER INPUT
                         │
        ┌────────────────┼────────────────┐
        ↓                ↓                ↓
      Crop             Stage           Region
        │                │                │
        └────────────────┼────────────────┘
                         ↓
                      Question
                         ↓
                ┌─────────────────┐
                │ Hierarchical     │
                │ Rule Matching    │
                └────────┬────────┘
                         ↓
                Candidate Rules
                         ↓
                ┌─────────────────┐
                │ Weighted Scoring│
                └────────┬────────┘
                         ↓
                Best Matching Rule
                         ↓
                ┌─────────────────┐
                │ Context Filter  │
                │ Weather / Soil  │
                │ Irrigation      │
                └────────┬────────┘
                         ↓
                ┌─────────────────┐
                │ Advisory Builder│
                └────────┬────────┘
                         ↓
             Fertilizer / Irrigation
             Pest / Soil / Weather
                         ↓
                  FINAL ADVISORY


                  Yes bro. These are the 30 combinations you currently have in your advisoryTestCombinations list:

Tomato + Flowering + Pest Monitoring
Tomato + Flowering + Irrigation
Tomato + Flowering + Fertilizer
Tomato + Fruiting + Fertilizer
Tomato + Fruit Development + Fruiting Monitoring
Onion + Bulb Development + Irrigation
Onion + Bulb Development + Fertilizer
Onion + Vegetative Growth + Pest Monitoring
Wheat + Grain Development + Irrigation
Wheat + Grain Development + Fertilizer
Wheat + Harvesting + Harvest Preparation
Cotton + Flowering + Pest Monitoring
Cotton + Flowering + Fertilizer
Cotton + Vegetative Growth + Irrigation
Rice + Vegetative Growth + Irrigation
Rice + Grain Development + Fertilizer
Sugarcane + Vegetative Growth + General Care
Sugarcane + Vegetative Growth + Irrigation
Pomegranate + Fruiting + Irrigation
Pomegranate + Fruiting + Fertilizer
Soybean + Vegetative Growth + Pest Monitoring
Soybean + Vegetative Growth + Irrigation
Maize + Vegetative Growth + Irrigation
Maize + Vegetative Growth + Fertilizer
Chickpea + Flowering + Irrigation
Chickpea + Flowering + Pest Monitoring
Groundnut + Flowering + General Care
Chilli + Fruiting + Pest Monitoring
Tomato + Fruiting + Pest Monitoring
Tomato + Fruiting + General Care
Best 3-language test

For checking the language system, use Combination #1:

English

Tomato → Flowering → Maharashtra → Solapur → Pest Monitoring

Hindi

टमाटर → फूल अवस्था → महाराष्ट्र → सोलापुर → कीट निगरानी

Marathi

टोमॅटो → फुलोरा अवस्था → महाराष्ट्र → सोलापूर → कीड निरीक्षण


| #  | Crop               | Stage               | Exact `question` key  | Question to select/ask                 | Score |
| -- | ------------------ | ------------------- | --------------------- | -------------------------------------- | ----: |
| 1  | Tomato             | Flowering           | `pest_monitoring`     | What should I monitor for pests?       |    95 |
| 2  | Tomato             | Flowering           | `irrigation`          | How much irrigation is needed?         |    95 |
| 3  | Tomato             | Flowering           | `fertilizer`          | What fertilizer care is needed?        |    95 |
| 4  | Tomato             | Fruiting            | `fertilizer`          | What fertilizer care is needed?        |    95 |
| 5  | Tomato             | Fruiting            | `pest_monitoring`     | What should I monitor for pests?       |    95 |
| 6  | Tomato             | Fruit Development   | `fruiting_monitoring` | What should I monitor during fruiting? |    90 |
| 7  | Onion              | Bulb Development    | `irrigation`          | How much irrigation is needed?         |    95 |
| 8  | Onion              | Bulb Development    | `fertilizer`          | What fertilizer care is needed?        |    95 |
| 9  | Onion              | Vegetative Growth   | `pest_monitoring`     | What should I monitor for pests?       |    90 |
| 10 | Wheat              | Grain Development   | `irrigation`          | How much irrigation is needed?         |    95 |
| 11 | Wheat              | Grain Development   | `fertilizer`          | What fertilizer care is needed?        |    95 |
| 12 | Wheat              | Harvesting          | `harvest_preparation` | When should I prepare for harvesting?  |    90 |
| 13 | Cotton             | Flowering           | `fertilizer`          | What fertilizer care is needed?        |    95 |
| 14 | Cotton             | Flowering           | `pest_monitoring`     | What should I monitor for pests?       |    95 |
| 15 | Cotton             | Vegetative Growth   | `irrigation`          | How much irrigation is needed?         |    90 |
| 16 | Rice               | Vegetative Growth   | `irrigation`          | How much irrigation is needed?         |    90 |
| 17 | Rice               | Grain Development   | `fertilizer`          | What fertilizer care is needed?        |    90 |
| 18 | Sugarcane          | Vegetative Growth   | `general_care`        | Give me general crop-care advice.      |    90 |
| 19 | Sugarcane          | Vegetative Growth   | `irrigation`          | How much irrigation is needed?         |    90 |
| 20 | Pomegranate        | Fruiting            | `irrigation`          | How much irrigation is needed?         |    95 |
| 21 | Pomegranate        | Fruiting            | `fertilizer`          | What fertilizer care is needed?        |    95 |
| 22 | Soybean            | Vegetative Growth   | `pest_monitoring`     | What should I monitor for pests?       |    95 |
| 23 | Soybean            | Vegetative Growth   | `irrigation`          | How much irrigation is needed?         |    90 |
| 24 | Maize              | Vegetative Growth   | `fertilizer`          | What fertilizer care is needed?        |    90 |
| 25 | Maize              | Vegetative Growth   | `irrigation`          | How much irrigation is needed?         |    90 |
| 26 | Chickpea           | Flowering           | `irrigation`          | How much irrigation is needed?         |    95 |
| 27 | Groundnut          | Flowering           | `general_care`        | Give me general crop-care advice.      |    90 |
| 28 | Chilli             | Fruiting            | `pest_monitoring`     | What should I monitor for pests?       |    95 |
| 29 | Chickpea           | Flowering           | `pest_monitoring`     | What should I monitor for pests?       |    90 |
| 30 | **Any crop** (`*`) | **Any stage** (`*`) | `general_care`        | Give me general crop-care advice.      |    40 |


git add .
git commit -m "Update AgriSense advisory system"
git push