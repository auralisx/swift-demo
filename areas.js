/* Health areas for the lab test page. In WordPress this is a normal category on each test, so staff can change it. The lab must check this list */
const AREAS=[
['Thyroid',/thyro|\btsh\b|triido|tpo|\bt[34]\b|thyroid function/i,/parathyroid|para thyroid/i,'Thyroid'],
['Sugar and diabetes',/glucose|sugar|hba1c|insulin|c-peptide|g\.t\.t|\bgct\b|ketone|microalbumin/i,/pcod/i,'Sugar'],
['Heart and cholesterol',/cholest|lipid|triglycer|troponin|creatine phospho|bnp|sensitive crp|homocyst|hdl|vldl/i,/cholinest/i,'Cholesterol'],
['Liver',/liver|bilirubin|sgot|sgpt|\bast\b|\balt\b|alkaline|gamma gt|albumin|globulin|a\/g|bile acid|hepatitis|\bh[ac]v\b|hbs|hbe|hbc|hbv|hev|total protein|lipase|amylase/i,/immunoglob|microalb|thyroglob/i,'Liver'],
['Kidneys and urine',/creatnine|creatinine|urea\b|\bbun\b|uric|microalb|urine|rft|renal|kidney|sodium|potassium|chloride|cloride|phosph(ate|orus)|bicarb/i,/alkaline/i,'Kidneys'],
['Blood count and clotting',/blood count|eosin|lympho|neutro|haemoglobin|mean|\bm ?c ?[hv]|platelet|\besr\b|reticul|blood group|bleeding|clotting|aptt|\bpt\b|prothrom|d dimer|coomb|peripheral|pbs|\bpcv\b|\brbc\b|\bwbc\b|\btlc\b|\bdlc\b|g6pd|electroph|fibrin|sickl|\brh\b|total count/i,/mullerian/i],
['Vitamins and minerals',/vitamin|vit d|b12|folic|folate|iron|ferritin|calcium|magnes|zinc|tibc|transfer/i,/environment/i,'Vitamins'],
['Pregnancy and fertility',/hcg|pregnan|semen|mullerian|fertil|torch|rubella|follicle|leut|\blh\b|progest|prolactin|estradiol|pcod|quad|double marker|triple/i,null,'Pregnancy'],
['Hormones',/hormone|cortisol|acth|testost|dhea|estradiol|prolactin|progest|\bpth\b|gonado|\blh\b|pcod|aldoster|renin|growth|17/i,/hcg/i],
['Fever and infection',/procalciton|dengue|malaria|widal|typh|leptos|brucell|culture|stain|crp|c-reactive|aso\b|scrub|k39|hiv|hcv|hav|hev|hepatitis|hbs|vdrl|rpr|tpha|herpes|hsv|cmv|cytomeg|toxopl|rubella|pylori|igra|mantoux|tb\b|afb|fung|koh|mycodot|ink|echino|filar|chikun|covid|influ|stool|occult|gene ?x|hpv|epstein|amoeb|cysticer|torch|syph|viral|virus/i,/sensitive crp/i],
['Allergy and immunity',/allerg|\bige\b|\big[agm]\b|immunoglob|\bana\b|anti ?nuc|anca|ccp|ds dna|gbm|\bena\b|extractable|rheum|\bra\b|complement|hla|lupus|cardiolip|phosphol|ace level|smooth|ttg|celiac/i,/hav|hev|cmv|cytomeg|hsv|dengue|brucell|leptos|rubella|toxo|h\.? ?pylori|echino|widal|scrub|torch|typhi/i],
['Cancer and tissue',/\bca ?\d|cea\b|alpha feto|psa|biops|cytolog|fnac|lbc|hpv|pap|histo|bence|immunohis|thyroglobulin$/i,/^anti/i],
['Drug screening',/amphet|barbit|cocain|marijuana|drug abuse/i]];
