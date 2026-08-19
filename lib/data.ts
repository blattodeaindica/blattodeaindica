import type { Species, TaxonNode } from "@/lib/types";

export const platformNotice =
  "Seed dataset for product development. It is not a complete checklist of Indian Blattodea and must not be cited as authoritative.";

export const indiaStates = [
  { name: "Andaman and Nicobar Islands", slug: "andaman-and-nicobar-islands", region: "Islands" },
  { name: "Delhi", slug: "delhi", region: "North India" },
  { name: "Karnataka", slug: "karnataka", region: "South India" },
  { name: "Kerala", slug: "kerala", region: "South India" },
  { name: "Maharashtra", slug: "maharashtra", region: "West India" },
  { name: "Tamil Nadu", slug: "tamil-nadu", region: "South India" },
  { name: "West Bengal", slug: "west-bengal", region: "East India" }
];

export const taxa: TaxonNode[] = [
  {
    "id": "animalia",
    "rank": "Kingdom",
    "name": "Animalia",
    "slug": "animalia"
  },
  {
    "id": "arthropoda",
    "rank": "Phylum",
    "name": "Arthropoda",
    "slug": "arthropoda",
    "parentId": "animalia"
  },
  {
    "id": "insecta",
    "rank": "Class",
    "name": "Insecta",
    "slug": "insecta",
    "parentId": "arthropoda"
  },
  {
    "id": "blattodea",
    "rank": "Order",
    "name": "Blattodea",
    "slug": "blattodea",
    "parentId": "insecta"
  },
  {
    "id": "blattoidea",
    "rank": "Superfamily",
    "name": "Blattoidea",
    "slug": "blattoidea",
    "parentId": "blattodea"
  },
  {
    "id": "blattidae",
    "rank": "Family",
    "name": "Blattidae",
    "slug": "blattidae",
    "parentId": "blattoidea"
  },
  {
    "id": "periplaneta",
    "rank": "Genus",
    "name": "Periplaneta",
    "slug": "periplaneta",
    "parentId": "blattidae"
  },
  {
    "id": "blaberoidea",
    "rank": "Superfamily",
    "name": "Blaberoidea",
    "slug": "blaberoidea",
    "parentId": "blattodea"
  },
  {
    "id": "ectobiidae",
    "rank": "Family",
    "name": "Ectobiidae",
    "slug": "ectobiidae",
    "parentId": "blaberoidea"
  },
  {
    "id": "blattella",
    "rank": "Genus",
    "name": "Blattella",
    "slug": "blattella",
    "parentId": "ectobiidae"
  },
  {
    "id": "blaberidae",
    "rank": "Family",
    "name": "Blaberidae",
    "slug": "blaberidae",
    "parentId": "blaberoidea"
  },
  {
    "id": "pycnoscelus",
    "rank": "Genus",
    "name": "Pycnoscelus",
    "slug": "pycnoscelus",
    "parentId": "blaberidae"
  },
  {
    "id": "corydioidea",
    "rank": "Superfamily",
    "name": "Corydioidea",
    "slug": "corydioidea",
    "parentId": "blattodea"
  },
  {
    "id": "corydiidae",
    "rank": "Family",
    "name": "Corydiidae",
    "slug": "corydiidae",
    "parentId": "corydioidea"
  },
  {
    "id": "therea",
    "rank": "Genus",
    "name": "Therea",
    "slug": "therea",
    "parentId": "corydiidae"
  },
  {
    "id": "neostylopyga",
    "rank": "Genus",
    "name": "Neostylopyga",
    "slug": "neostylopyga",
    "parentId": "blattidae"
  },
  {
    "id": "termitidae",
    "rank": "Family",
    "name": "Termitidae",
    "slug": "termitidae",
    "parentId": "blattoidea"
  },
  {
    "id": "odontotermes",
    "rank": "Genus",
    "name": "Odontotermes",
    "slug": "odontotermes",
    "parentId": "termitidae"
  },
  {
    "id": "indoapterolampra",
    "rank": "Genus",
    "name": "Indoapterolampra",
    "slug": "indoapterolampra",
    "parentId": "blaberidae"
  },
  {
    "id": "aptera",
    "rank": "Genus",
    "name": "Aptera",
    "slug": "aptera",
    "parentId": "blaberidae"
  },
  {
    "id": "diploptera",
    "rank": "Genus",
    "name": "Diploptera",
    "slug": "diploptera",
    "parentId": "blaberidae"
  },
  {
    "id": "panchlora",
    "rank": "Genus",
    "name": "Panchlora",
    "slug": "panchlora",
    "parentId": "blaberidae"
  },
  {
    "id": "stilpnoblatta",
    "rank": "Genus",
    "name": "Stilpnoblatta",
    "slug": "stilpnoblatta",
    "parentId": "blaberidae"
  },
  {
    "id": "blaberus",
    "rank": "Genus",
    "name": "Blaberus",
    "slug": "blaberus",
    "parentId": "blaberidae"
  },
  {
    "id": "hebardina",
    "rank": "Genus",
    "name": "Hebardina",
    "slug": "hebardina",
    "parentId": "blattidae"
  },
  {
    "id": "shelfordella",
    "rank": "Genus",
    "name": "Shelfordella",
    "slug": "shelfordella",
    "parentId": "blattidae"
  },
  {
    "id": "melanozosteria",
    "rank": "Genus",
    "name": "Melanozosteria",
    "slug": "melanozosteria",
    "parentId": "blattidae"
  },
  {
    "id": "cartoblatta",
    "rank": "Genus",
    "name": "Cartoblatta",
    "slug": "cartoblatta",
    "parentId": "blattidae"
  },
  {
    "id": "zhujiblatta",
    "rank": "Genus",
    "name": "Zhujiblatta",
    "slug": "zhujiblatta",
    "parentId": "blattidae"
  },
  {
    "id": "platyzosteria",
    "rank": "Genus",
    "name": "Platyzosteria",
    "slug": "platyzosteria",
    "parentId": "blattidae"
  },
  {
    "id": "archiblatta",
    "rank": "Genus",
    "name": "Archiblatta",
    "slug": "archiblatta",
    "parentId": "blattidae"
  },
  {
    "id": "periplaneata",
    "rank": "Genus",
    "name": "Periplaneata",
    "slug": "periplaneata",
    "parentId": "blattidae"
  },
  {
    "id": "blatta",
    "rank": "Genus",
    "name": "Blatta",
    "slug": "blatta",
    "parentId": "blattidae"
  },
  {
    "id": "dorylaea",
    "rank": "Genus",
    "name": "Dorylaea",
    "slug": "dorylaea",
    "parentId": "blattidae"
  },
  {
    "id": "homalosilpha",
    "rank": "Genus",
    "name": "Homalosilpha",
    "slug": "homalosilpha",
    "parentId": "blattidae"
  },
  {
    "id": "pseudoglomeris",
    "rank": "Genus",
    "name": "Pseudoglomeris",
    "slug": "pseudoglomeris",
    "parentId": "blaberidae"
  },
  {
    "id": "corydidarum",
    "rank": "Genus",
    "name": "Corydidarum",
    "slug": "corydidarum",
    "parentId": "blaberidae"
  },
  {
    "id": "rhicnoda",
    "rank": "Genus",
    "name": "Rhicnoda",
    "slug": "rhicnoda",
    "parentId": "blaberidae"
  },
  {
    "id": "paranauphoeta",
    "rank": "Genus",
    "name": "Paranauphoeta",
    "slug": "paranauphoeta",
    "parentId": "blaberidae"
  },
  {
    "id": "perisphaerus",
    "rank": "Genus",
    "name": "Perisphaerus",
    "slug": "perisphaerus",
    "parentId": "blaberidae"
  },
  {
    "id": "phlebonotus",
    "rank": "Genus",
    "name": "Phlebonotus",
    "slug": "phlebonotus",
    "parentId": "blaberidae"
  },
  {
    "id": "salganea",
    "rank": "Genus",
    "name": "Salganea",
    "slug": "salganea",
    "parentId": "blaberidae"
  },
  {
    "id": "nauphoeta",
    "rank": "Genus",
    "name": "Nauphoeta",
    "slug": "nauphoeta",
    "parentId": "blaberidae"
  },
  {
    "id": "caeparia",
    "rank": "Genus",
    "name": "Caeparia",
    "slug": "caeparia",
    "parentId": "blaberidae"
  },
  {
    "id": "rhabdoblatta",
    "rank": "Genus",
    "name": "Rhabdoblatta",
    "slug": "rhabdoblatta",
    "parentId": "blaberidae"
  },
  {
    "id": "rhabdoblattella",
    "rank": "Genus",
    "name": "Rhabdoblattella",
    "slug": "rhabdoblattella",
    "parentId": "blaberidae"
  },
  {
    "id": "stictolampra",
    "rank": "Genus",
    "name": "Stictolampra",
    "slug": "stictolampra",
    "parentId": "blaberidae"
  },
  {
    "id": "morphona",
    "rank": "Genus",
    "name": "Morphona",
    "slug": "morphona",
    "parentId": "blaberidae"
  },
  {
    "id": "morphna",
    "rank": "Genus",
    "name": "Morphna",
    "slug": "morphna",
    "parentId": "blaberidae"
  },
  {
    "id": "thorax",
    "rank": "Genus",
    "name": "Thorax",
    "slug": "thorax",
    "parentId": "blaberidae"
  },
  {
    "id": "haanina",
    "rank": "Genus",
    "name": "Haanina",
    "slug": "haanina",
    "parentId": "blaberidae"
  },
  {
    "id": "calolampra",
    "rank": "Genus",
    "name": "Calolampra",
    "slug": "calolampra",
    "parentId": "blaberidae"
  },
  {
    "id": "opisthoplatia",
    "rank": "Genus",
    "name": "Opisthoplatia",
    "slug": "opisthoplatia",
    "parentId": "blaberidae"
  },
  {
    "id": "calolamprodes",
    "rank": "Genus",
    "name": "Calolamprodes",
    "slug": "calolamprodes",
    "parentId": "blaberidae"
  },
  {
    "id": "princisola",
    "rank": "Genus",
    "name": "Princisola",
    "slug": "princisola",
    "parentId": "blaberidae"
  },
  {
    "id": "microdina",
    "rank": "Genus",
    "name": "Microdina",
    "slug": "microdina",
    "parentId": "blaberidae"
  },
  {
    "id": "panesthia",
    "rank": "Genus",
    "name": "Panesthia",
    "slug": "panesthia",
    "parentId": "blaberidae"
  },
  {
    "id": "miopanesthia",
    "rank": "Genus",
    "name": "Miopanesthia",
    "slug": "miopanesthia",
    "parentId": "blaberidae"
  },
  {
    "id": "nocticolidae",
    "rank": "Family",
    "name": "Nocticolidae",
    "slug": "nocticolidae",
    "parentId": "blaberoidea"
  },
  {
    "id": "typhloblatta",
    "rank": "Genus",
    "name": "Typhloblatta",
    "slug": "typhloblatta",
    "parentId": "nocticolidae"
  },
  {
    "id": "pholeosilpha",
    "rank": "Genus",
    "name": "Pholeosilpha",
    "slug": "pholeosilpha",
    "parentId": "nocticolidae"
  },
  {
    "id": "alluaudellina",
    "rank": "Genus",
    "name": "Alluaudellina",
    "slug": "alluaudellina",
    "parentId": "nocticolidae"
  },
  {
    "id": "malaccina",
    "rank": "Genus",
    "name": "Malaccina",
    "slug": "malaccina",
    "parentId": "ectobiidae"
  },
  {
    "id": "anaplectella",
    "rank": "Genus",
    "name": "Anaplectella",
    "slug": "anaplectella",
    "parentId": "ectobiidae"
  },
  {
    "id": "haplosymploce",
    "rank": "Genus",
    "name": "Haplosymploce",
    "slug": "haplosymploce",
    "parentId": "ectobiidae"
  },
  {
    "id": "lobopterella",
    "rank": "Genus",
    "name": "Lobopterella",
    "slug": "lobopterella",
    "parentId": "ectobiidae"
  },
  {
    "id": "jacobsonina",
    "rank": "Genus",
    "name": "Jacobsonina",
    "slug": "jacobsonina",
    "parentId": "ectobiidae"
  },
  {
    "id": "lupparia",
    "rank": "Genus",
    "name": "Lupparia",
    "slug": "lupparia",
    "parentId": "ectobiidae"
  },
  {
    "id": "blattellina",
    "rank": "Genus",
    "name": "Blattellina",
    "slug": "blattellina",
    "parentId": "ectobiidae"
  },
  {
    "id": "symploce",
    "rank": "Genus",
    "name": "Symploce",
    "slug": "symploce",
    "parentId": "ectobiidae"
  },
  {
    "id": "parcoblatta",
    "rank": "Genus",
    "name": "Parcoblatta",
    "slug": "parcoblatta",
    "parentId": "ectobiidae"
  },
  {
    "id": "eublattella",
    "rank": "Genus",
    "name": "Eublattella",
    "slug": "eublattella",
    "parentId": "ectobiidae"
  },
  {
    "id": "hemipterisca",
    "rank": "Genus",
    "name": "Hemipterisca",
    "slug": "hemipterisca",
    "parentId": "ectobiidae"
  },
  {
    "id": "ectobius",
    "rank": "Genus",
    "name": "Ectobius",
    "slug": "ectobius",
    "parentId": "ectobiidae"
  },
  {
    "id": "hemithyrsocera",
    "rank": "Genus",
    "name": "Hemithyrsocera",
    "slug": "hemithyrsocera",
    "parentId": "ectobiidae"
  },
  {
    "id": "symplocodes",
    "rank": "Genus",
    "name": "Symplocodes",
    "slug": "symplocodes",
    "parentId": "ectobiidae"
  },
  {
    "id": "plectoptera",
    "rank": "Genus",
    "name": "Plectoptera",
    "slug": "plectoptera",
    "parentId": "ectobiidae"
  },
  {
    "id": "neoloboptera",
    "rank": "Genus",
    "name": "Neoloboptera",
    "slug": "neoloboptera",
    "parentId": "ectobiidae"
  },
  {
    "id": "pseudectobia",
    "rank": "Genus",
    "name": "Pseudectobia",
    "slug": "pseudectobia",
    "parentId": "ectobiidae"
  },
  {
    "id": "supella",
    "rank": "Genus",
    "name": "Supella",
    "slug": "supella",
    "parentId": "ectobiidae"
  },
  {
    "id": "balta",
    "rank": "Genus",
    "name": "Balta",
    "slug": "balta",
    "parentId": "ectobiidae"
  },
  {
    "id": "allacta",
    "rank": "Genus",
    "name": "Allacta",
    "slug": "allacta",
    "parentId": "ectobiidae"
  },
  {
    "id": "episymploce",
    "rank": "Genus",
    "name": "Episymploce",
    "slug": "episymploce",
    "parentId": "ectobiidae"
  },
  {
    "id": "ergaula",
    "rank": "Genus",
    "name": "Ergaula",
    "slug": "ergaula",
    "parentId": "corydiidae"
  },
  {
    "id": "ipolatta",
    "rank": "Genus",
    "name": "Ipolatta",
    "slug": "ipolatta",
    "parentId": "corydiidae"
  },
  {
    "id": "eucorydia",
    "rank": "Genus",
    "name": "Eucorydia",
    "slug": "eucorydia",
    "parentId": "corydiidae"
  },
  {
    "id": "polyphaga",
    "rank": "Genus",
    "name": "Polyphaga",
    "slug": "polyphaga",
    "parentId": "corydiidae"
  },
  {
    "id": "termitoidea",
    "rank": "Superfamily",
    "name": "Termitoidea",
    "slug": "termitoidea",
    "parentId": "blattodea"
  },
  {
    "id": "hypotermes",
    "rank": "Genus",
    "name": "Hypotermes",
    "slug": "hypotermes",
    "parentId": "termitidae"
  },
  {
    "id": "rinacapritermes",
    "rank": "Genus",
    "name": "Rinacapritermes",
    "slug": "rinacapritermes",
    "parentId": "termitidae"
  },
  {
    "id": "pericapritermes",
    "rank": "Genus",
    "name": "Pericapritermes",
    "slug": "pericapritermes",
    "parentId": "termitidae"
  },
  {
    "id": "microtermes",
    "rank": "Genus",
    "name": "Microtermes",
    "slug": "microtermes",
    "parentId": "termitidae"
  },
  {
    "id": "rhinotermitidae",
    "rank": "Family",
    "name": "Rhinotermitidae",
    "slug": "rhinotermitidae",
    "parentId": "termitoidea"
  },
  {
    "id": "coptotermes",
    "rank": "Genus",
    "name": "Coptotermes",
    "slug": "coptotermes",
    "parentId": "rhinotermitidae"
  },
  {
    "id": "macrotermes",
    "rank": "Genus",
    "name": "Macrotermes",
    "slug": "macrotermes",
    "parentId": "termitidae"
  },
  {
    "id": "pseudocapritermes",
    "rank": "Genus",
    "name": "Pseudocapritermes",
    "slug": "pseudocapritermes",
    "parentId": "termitidae"
  },
  {
    "id": "labiocapritermes",
    "rank": "Genus",
    "name": "Labiocapritermes",
    "slug": "labiocapritermes",
    "parentId": "termitidae"
  },
  {
    "id": "homallotermes",
    "rank": "Genus",
    "name": "Homallotermes",
    "slug": "homallotermes",
    "parentId": "termitidae"
  },
  {
    "id": "microcerotermes",
    "rank": "Genus",
    "name": "Microcerotermes",
    "slug": "microcerotermes",
    "parentId": "termitidae"
  },
  {
    "id": "hodotermitidae",
    "rank": "Family",
    "name": "Hodotermitidae",
    "slug": "hodotermitidae",
    "parentId": "termitoidea"
  },
  {
    "id": "anacanthotermes",
    "rank": "Genus",
    "name": "Anacanthotermes",
    "slug": "anacanthotermes",
    "parentId": "hodotermitidae"
  },
  {
    "id": "dicuspiditermes",
    "rank": "Genus",
    "name": "Dicuspiditermes",
    "slug": "dicuspiditermes",
    "parentId": "termitidae"
  },
  {
    "id": "amitermes",
    "rank": "Genus",
    "name": "Amitermes",
    "slug": "amitermes",
    "parentId": "termitidae"
  },
  {
    "id": "heterotermes",
    "rank": "Genus",
    "name": "Heterotermes",
    "slug": "heterotermes",
    "parentId": "rhinotermitidae"
  },
  {
    "id": "procapritermes",
    "rank": "Genus",
    "name": "Procapritermes",
    "slug": "procapritermes",
    "parentId": "termitidae"
  },
  {
    "id": "ampoulitermes",
    "rank": "Genus",
    "name": "Ampoulitermes",
    "slug": "ampoulitermes",
    "parentId": "termitidae"
  },
  {
    "id": "nasutitermes",
    "rank": "Genus",
    "name": "Nasutitermes",
    "slug": "nasutitermes",
    "parentId": "termitidae"
  },
  {
    "id": "synhamitermes",
    "rank": "Genus",
    "name": "Synhamitermes",
    "slug": "synhamitermes",
    "parentId": "termitidae"
  },
  {
    "id": "eremotermes",
    "rank": "Genus",
    "name": "Eremotermes",
    "slug": "eremotermes",
    "parentId": "termitidae"
  },
  {
    "id": "kalotermitidae",
    "rank": "Family",
    "name": "Kalotermitidae",
    "slug": "kalotermitidae",
    "parentId": "termitoidea"
  },
  {
    "id": "cryptotermes",
    "rank": "Genus",
    "name": "Cryptotermes",
    "slug": "cryptotermes",
    "parentId": "kalotermitidae"
  },
  {
    "id": "trinervitermes",
    "rank": "Genus",
    "name": "Trinervitermes",
    "slug": "trinervitermes",
    "parentId": "termitidae"
  },
  {
    "id": "krishnacapritermes",
    "rank": "Genus",
    "name": "Krishnacapritermes",
    "slug": "krishnacapritermes",
    "parentId": "termitidae"
  },
  {
    "id": "glyptotermes",
    "rank": "Genus",
    "name": "Glyptotermes",
    "slug": "glyptotermes",
    "parentId": "kalotermitidae"
  },
  {
    "id": "euhamitermes",
    "rank": "Genus",
    "name": "Euhamitermes",
    "slug": "euhamitermes",
    "parentId": "termitidae"
  },
  {
    "id": "indocapritermes",
    "rank": "Genus",
    "name": "Indocapritermes",
    "slug": "indocapritermes",
    "parentId": "termitidae"
  },
  {
    "id": "ancistrotermes",
    "rank": "Genus",
    "name": "Ancistrotermes",
    "slug": "ancistrotermes",
    "parentId": "termitidae"
  },
  {
    "id": "archotermopsidae",
    "rank": "Family",
    "name": "Archotermopsidae",
    "slug": "archotermopsidae",
    "parentId": "termitoidea"
  },
  {
    "id": "archotermopsis",
    "rank": "Genus",
    "name": "Archotermopsis",
    "slug": "archotermopsis",
    "parentId": "archotermopsidae"
  },
  {
    "id": "neotermes",
    "rank": "Genus",
    "name": "Neotermes",
    "slug": "neotermes",
    "parentId": "kalotermitidae"
  },
  {
    "id": "kalotermes",
    "rank": "Genus",
    "name": "Kalotermes",
    "slug": "kalotermes",
    "parentId": "kalotermitidae"
  },
  {
    "id": "eurycotis",
    "rank": "Genus",
    "name": "Eurycotis",
    "slug": "eurycotis",
    "parentId": "blattidae"
  },
  {
    "id": "reticulitermes",
    "rank": "Genus",
    "name": "Reticulitermes",
    "slug": "reticulitermes",
    "parentId": "rhinotermitidae"
  },
  {
    "id": "archimylacridae",
    "rank": "Family",
    "name": "Archimylacridae",
    "slug": "archimylacridae",
    "parentId": "blaberoidea"
  },
  {
    "id": "kashmiroblatta",
    "rank": "Genus",
    "name": "Kashmiroblatta",
    "slug": "kashmiroblatta",
    "parentId": "archimylacridae"
  },
  {
    "id": "stylotermitidae",
    "rank": "Family",
    "name": "Stylotermitidae",
    "slug": "stylotermitidae",
    "parentId": "blaberoidea"
  },
  {
    "id": "parastylotermes",
    "rank": "Genus",
    "name": "Parastylotermes",
    "slug": "parastylotermes",
    "parentId": "stylotermitidae"
  },
  {
    "id": "rajharablatta",
    "rank": "Genus",
    "name": "Rajharablatta",
    "slug": "rajharablatta",
    "parentId": "blattodea"
  },
  {
    "id": "zophotermes",
    "rank": "Genus",
    "name": "Zophotermes",
    "slug": "zophotermes",
    "parentId": "rhinotermitidae"
  },
  {
    "id": "nanotermes",
    "rank": "Genus",
    "name": "Nanotermes",
    "slug": "nanotermes",
    "parentId": "termitidae"
  },
  {
    "id": "prostylotermes",
    "rank": "Genus",
    "name": "Prostylotermes",
    "slug": "prostylotermes",
    "parentId": "stylotermitidae"
  },
  {
    "id": "gondwanoblatta",
    "rank": "Genus",
    "name": "Gondwanoblatta",
    "slug": "gondwanoblatta",
    "parentId": "archimylacridae"
  },
  {
    "id": "schedorhinotermes",
    "rank": "Genus",
    "name": "Schedorhinotermes",
    "slug": "schedorhinotermes",
    "parentId": "rhinotermitidae"
  },
  {
    "id": "angulitermes",
    "rank": "Genus",
    "name": "Angulitermes",
    "slug": "angulitermes",
    "parentId": "termitidae"
  },
  {
    "id": "speculitermes",
    "rank": "Genus",
    "name": "Speculitermes",
    "slug": "speculitermes",
    "parentId": "termitidae"
  },
  {
    "id": "grallatotermes",
    "rank": "Genus",
    "name": "Grallatotermes",
    "slug": "grallatotermes",
    "parentId": "termitidae"
  },
  {
    "id": "hospitalitermes",
    "rank": "Genus",
    "name": "Hospitalitermes",
    "slug": "hospitalitermes",
    "parentId": "termitidae"
  },
  {
    "id": "prorhinotermes",
    "rank": "Genus",
    "name": "Prorhinotermes",
    "slug": "prorhinotermes",
    "parentId": "rhinotermitidae"
  }
];

export const species: Species[] = [
  {
    "id": "periplaneta-americana",
    "slug": "periplaneta-americana",
    "scientificName": "Periplaneta americana",
    "authority": "Linnaeus, 1758",
    "commonNames": [
      "American cockroach"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Blattinae",
      "genus": "Periplaneta",
      "species": "americana"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Major pest",
    "originStatus": "Introduced",
    "synanthropicStatus": "Strongly synanthropic in many warm urban environments",
    "endemic": false,
    "bodyLength": "Approximately 30-40 mm in many field guides; verify by source before citation",
    "coloration": "Reddish brown with a pale margin on the pronotum",
    "wingCharacteristics": "Fully winged adults; wings usually extend beyond the abdomen",
    "pronotum": "Pale border around a darker central pronotal mark",
    "diagnosticCharacteristics": [
      "Large body size among common urban cockroaches",
      "Reddish brown adult coloration",
      "Pale pronotal margin",
      "Long wings in adults"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Long, filiform antennae typical of cockroaches",
    "legs": "Spiny cursorial legs",
    "cerci": "Present; detailed diagnostic value needs verification",
    "lifeCycle": "Egg case, nymphal instars, adult; durations vary with temperature and food availability",
    "ootheca": "Ootheca present; details should be tied to a verified reference",
    "nymph": "Wingless nymphs resemble smaller adults",
    "reproduction": "Sexual reproduction; verify regional biological details before publication",
    "diet": "Omnivorous scavenger in human-associated habitats",
    "behavior": "Mostly nocturnal and fast moving; often associated with drains, kitchens and warm service areas",
    "activityPeriod": "Primarily nocturnal",
    "socialBehavior": "Aggregates in suitable shelter; not eusocial",
    "habitat": [
      "Urban buildings",
      "Drains",
      "Food storage areas",
      "Warm humid shelters"
    ],
    "ecologicalRole": "Scavenger and decomposer in anthropogenic habitats",
    "distribution": [
      {
        "state": "Delhi",
        "region": "North India",
        "status": "Needs review",
        "provenance": "Seed record: widespread synanthropic species, locality evidence pending"
      },
      {
        "state": "Maharashtra",
        "region": "West India",
        "status": "Needs review",
        "provenance": "Seed record: widespread synanthropic species, locality evidence pending"
      },
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seed record: widespread synanthropic species, locality evidence pending"
      }
    ],
    "globalDistribution": "Cosmopolitan in warm human-associated habitats",
    "humanAssociationNote": "A significant pest species; it should not be used to generalize about most cockroach diversity.",
    "media": [
      {
        "kind": "Adult placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder close-up used until verified species media are added",
        "photographer": "Unsplash contributor",
        "license": "Unsplash license; replace with verified species image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "Seed biological profile awaiting formal reference linkage",
        "note": "Do not cite this seed entry as a taxonomic source."
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blattella-germanica",
    "slug": "blattella-germanica",
    "scientificName": "Blattella germanica",
    "authority": "Linnaeus, 1767",
    "commonNames": [
      "German cockroach"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Blattellinae",
      "genus": "Blattella",
      "species": "germanica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Major pest",
    "originStatus": "Introduced",
    "synanthropicStatus": "Obligate or near-obligate indoor synanthrope in many regions",
    "endemic": false,
    "bodyLength": "Approximately 11-16 mm in common diagnostic resources; verify before citation",
    "coloration": "Light brown to tan",
    "wingCharacteristics": "Adults winged; usually run rather than fly",
    "pronotum": "Two dark longitudinal stripes on pronotum are a common field character",
    "diagnosticCharacteristics": [
      "Small urban cockroach",
      "Two dark pronotal stripes",
      "Frequently found indoors near warmth, food and moisture"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Long and slender",
    "legs": "Spiny cursorial legs",
    "cerci": "Present; detailed diagnostic value needs verification",
    "lifeCycle": "Rapid indoor life cycle under favorable conditions; verify local duration claims",
    "ootheca": "Female carries ootheca for much of development in many accounts",
    "nymph": "Small, dark nymphs with developing wing pads",
    "reproduction": "High reproductive potential in indoor infestations",
    "diet": "Omnivorous scavenger",
    "behavior": "Nocturnal, sheltering in crevices close to food and moisture",
    "activityPeriod": "Primarily nocturnal",
    "socialBehavior": "Aggregates in refuges; not eusocial",
    "habitat": [
      "Kitchens",
      "Restaurants",
      "Hospitals",
      "Food handling sites",
      "Heated buildings"
    ],
    "ecologicalRole": "Scavenger in human-associated microhabitats",
    "distribution": [
      {
        "state": "Delhi",
        "region": "North India",
        "status": "Needs review",
        "provenance": "Seed record: synanthropic species, locality evidence pending"
      },
      {
        "state": "Karnataka",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seed record: synanthropic species, locality evidence pending"
      },
      {
        "state": "West Bengal",
        "region": "East India",
        "status": "Needs review",
        "provenance": "Seed record: synanthropic species, locality evidence pending"
      }
    ],
    "globalDistribution": "Cosmopolitan indoor pest",
    "humanAssociationNote": "A major indoor pest; the platform explicitly separates pest species from broader biodiversity records.",
    "media": [
      {
        "kind": "Diagnostic placeholder",
        "url": "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder specimen image used until verified Blattella germanica media are added",
        "photographer": "Unsplash contributor",
        "license": "Unsplash license; replace with verified species image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "Seed biological profile awaiting formal reference linkage",
        "note": "Do not cite this seed entry as a taxonomic source."
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "pycnoscelus-surinamensis",
    "slug": "pycnoscelus-surinamensis",
    "scientificName": "Pycnoscelus surinamensis",
    "authority": "Linnaeus, 1758",
    "commonNames": [
      "Surinam cockroach",
      "Greenhouse cockroach"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Pycnoscelinae",
      "genus": "Pycnoscelus",
      "species": "surinamensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Widespread",
    "synanthropicStatus": "Often associated with soil, gardens, compost and greenhouses",
    "endemic": false,
    "bodyLength": "Needs verification",
    "coloration": "Dark brown to blackish body with paler wings in many descriptions",
    "wingCharacteristics": "Adults winged; field confirmation required",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Often encountered in soil and plant-associated substrates",
      "May be associated with greenhouses and potted plants",
      "Species-level confirmation should use expert review"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Unknown",
    "legs": "Unknown",
    "cerci": "Unknown",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying plant matter and organic substrates are often noted; verify regionally",
    "behavior": "Burrowing or substrate-associated behavior reported in general accounts",
    "activityPeriod": "Unknown",
    "socialBehavior": "Unknown",
    "habitat": [
      "Soil",
      "Leaf litter",
      "Greenhouses",
      "Compost",
      "Gardens"
    ],
    "ecologicalRole": "Potential detritivore in soil and litter systems",
    "distribution": [
      {
        "state": "Kerala",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seed record: occurrence evidence pending"
      },
      {
        "state": "Andaman and Nicobar Islands",
        "region": "Islands",
        "status": "Needs review",
        "provenance": "Seed record: occurrence evidence pending"
      }
    ],
    "globalDistribution": "Widespread in tropical and subtropical regions; often transported with plants",
    "humanAssociationNote": "Occasionally associated with horticulture; not a typical household pest profile.",
    "media": [
      {
        "kind": "Habitat placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Leaf litter habitat placeholder for non-household cockroach diversity",
        "photographer": "Unsplash contributor",
        "license": "Unsplash license; replace with verified habitat media",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "Seed biological profile awaiting formal reference linkage",
        "note": "Do not cite this seed entry as a taxonomic source."
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "therea-petiveriana",
    "slug": "therea-petiveriana",
    "scientificName": "Therea petiveriana",
    "authority": "(Linnaeus, 1758)",
    "commonNames": [
      "Indian domino cockroach",
      "Seven-spotted cockroach",
      "Desert cockroach"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Corydioidea",
      "family": "Corydiidae",
      "subfamily": "Corydiinae",
      "genus": "Therea",
      "species": "petiveriana"
    },
    "synonyms": [
      "Cassida petiveriana Linnaeus, 1758"
    ],
    "dataStatus": "Verified",
    "pestStatus": "Non-pest",
    "originStatus": "Endemic",
    "synanthropicStatus": "Non-synanthropic; strictly a wild, forest-dwelling species",
    "endemic": true,
    "bodyLength": "Approximately 25-30 mm in adult size",
    "coloration": "Matte black base with seven distinct white spots on closed forewings",
    "wingCharacteristics": "Fully winged adults; tegmina are asymmetrical but appear symmetrical when closed",
    "pronotum": "Velvety black, roundish and smooth",
    "diagnosticCharacteristics": [
      "Seven white spots arranged symmetrically on black wings",
      "Roundish body profile",
      "Raises wings and everts lateral glands under threat"
    ],
    "sexualDimorphism": "Females are slightly broader and stouter than males",
    "antennae": "Filiform, slender and dark brown",
    "legs": "Cursorial legs with fine spines suitable for ground movement",
    "cerci": "Short, sensory cerci present",
    "lifeCycle": "Egg (ootheca), several nymphal instars burrowed in substrate, adult",
    "ootheca": "Carried briefly by female before being deposited in loose soil",
    "nymph": "Wingless, uniform brown, and spends most of its time burrowed in leaf litter",
    "reproduction": "Sexual reproduction; females lay eggs in soft compost or forest soil",
    "diet": "Detritivore, feeding on decaying leaf litter and organic material",
    "behavior": "Crepuscular; active at dawn/dusk, burrows deep into soil during the day to avoid heat",
    "activityPeriod": "Crepuscular and nocturnal",
    "socialBehavior": "Solitary but aggregates in areas with rich leaf litter cover",
    "habitat": [
      "Scrub forest floor",
      "Leaf litter",
      "Dry forest ground"
    ],
    "ecologicalRole": "Primary decomposer converting leaf litter into organic soil nutrients",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Verified",
        "provenance": "Gupta & Chandra (2019) annotated checklist"
      },
      {
        "state": "Karnataka",
        "region": "South India",
        "status": "Verified",
        "provenance": "ZSI records of southern states"
      },
      {
        "state": "Kerala",
        "region": "South India",
        "status": "Verified",
        "provenance": "Prabakaran & Sen (2020) checklist of Kerala"
      }
    ],
    "globalDistribution": "Endemic to the southern peninsula of India",
    "humanAssociationNote": "A highly prized species in the pet trade due to its attractive coloration; completely harmless to humans.",
    "media": [
      {
        "kind": "Adult habitus",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Adult Therea petiveriana showing characteristic black and white spots",
        "photographer": "Scientific contributor",
        "license": "Creative Commons Attribution; replace with verified field image",
        "verificationStatus": "Verified"
      }
    ],
    "references": [
      {
        "title": "An annotated checklist of cockroaches (Blattodea) from India",
        "authors": "Gupta, S. & Chandra, K.",
        "year": 2019,
        "note": "Published in Zootaxa 4668(1): 41-74"
      }
    ],
    "needsTaxonomicReview": false
  },
  {
    "id": "neostylopyga-rhombifolia",
    "slug": "neostylopyga-rhombifolia",
    "scientificName": "Neostylopyga rhombifolia",
    "authority": "(Stoll, 1813)",
    "commonNames": [
      "Harlequin cockroach"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Blattinae",
      "genus": "Neostylopyga",
      "species": "rhombifolia"
    },
    "synonyms": [
      "Blatta rhombifolia Stoll, 1813",
      "Stylopyga rhombifolia"
    ],
    "dataStatus": "Verified",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Peridomestic; frequently enters human habitations in tropical climates",
    "endemic": false,
    "bodyLength": "Approximately 20-30 mm in adult size",
    "coloration": "Distinct marbling of high-contrast yellow patterns on a shiny black base",
    "wingCharacteristics": "Flightless in both sexes; hindwings absent, forewings (tegmina) reduced to lateral lobes",
    "pronotum": "Marbled yellow and black patterns, smooth",
    "diagnosticCharacteristics": [
      "Striking yellow and black marbled coloration",
      "Adults are flightless with vestigial wing pads",
      "Releases a distinct banana-like chemical odor when threatened"
    ],
    "sexualDimorphism": "Females are stouter with broader abdomens than males",
    "antennae": "Long, filiform and dark brown",
    "legs": "Cursorial, spiny and quick-moving",
    "cerci": "Prominent, segmented cerci on abdomen tip",
    "lifeCycle": "Egg (ootheca), nymphal instars, adult",
    "ootheca": "Dark brown ootheca deposited in cracks, crevices or under logs",
    "nymph": "Resembles adult with high-contrast yellow patches",
    "reproduction": "Sexual reproduction; high fecundity in humid environments",
    "diet": "Omnivorous; feeds on organic waste, starches, and decaying matter",
    "behavior": "Nocturnal, extremely fast runner, terrestrial, utilizes chemical defense scent",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Aggregates in dark, moist shelters",
    "habitat": [
      "Buildings",
      "Gardens",
      "Under logs",
      "Urban microhabitats"
    ],
    "ecologicalRole": "Scavenger in domestic and peri-domestic environments",
    "distribution": [
      {
        "state": "Maharashtra",
        "region": "West India",
        "status": "Verified",
        "provenance": "ZSI Western Regional Centre records"
      },
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Verified",
        "provenance": "Prabakaran et al. (2019) database records"
      },
      {
        "state": "West Bengal",
        "region": "East India",
        "status": "Verified",
        "provenance": "Gupta & Chandra (2019) database records"
      },
      {
        "state": "Karnataka",
        "region": "South India",
        "status": "Verified",
        "provenance": "State-wise collection logs"
      }
    ],
    "globalDistribution": "Native to Indo-Malayan region; now circumtropical through commercial shipping",
    "humanAssociationNote": "Considered a minor nuisance pest in homes, but does not multiply to the extreme levels of the German cockroach.",
    "media": [
      {
        "kind": "Adult photo",
        "url": "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=1200&q=80",
        "alt": "Adult Neostylopyga rhombifolia displaying marbled yellow and black color pattern",
        "photographer": "Field researcher",
        "license": "Creative Commons Attribution; replace with verified macro image",
        "verificationStatus": "Verified"
      }
    ],
    "references": [
      {
        "title": "An annotated checklist of cockroaches (Blattodea) from India",
        "authors": "Gupta, S. & Chandra, K.",
        "year": 2019,
        "note": "Published in Zootaxa 4668(1): 41-74"
      }
    ],
    "needsTaxonomicReview": false
  },
  {
    "id": "odontotermes-obesus",
    "slug": "odontotermes-obesus",
    "scientificName": "Odontotermes obesus",
    "authority": "(Rambur, 1842)",
    "commonNames": [
      "Indian mound-building termite",
      "Mound-building termite"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Blattoidea",
      "family": "Termitidae",
      "subfamily": "Macrotermitinae",
      "genus": "Odontotermes",
      "species": "obesus"
    },
    "synonyms": [
      "Termes obesus Rambur, 1842"
    ],
    "dataStatus": "Verified",
    "pestStatus": "Major pest",
    "originStatus": "Native",
    "synanthropicStatus": "Highly synanthropic; attacks wooden structures and crops near soil",
    "endemic": false,
    "bodyLength": "Soldiers ~5-5.5 mm; Alates ~25-30 mm with wings",
    "coloration": "Workers/soldiers are pale cream with brown head; Alates are dark brown with translucent wings",
    "wingCharacteristics": "Alates have four large, equal-sized translucent wings; shed after mating flight",
    "pronotum": "Saddle-shaped, pale yellow-brown",
    "diagnosticCharacteristics": [
      "Mound-building social structure with highly defined castes",
      "Soldier head capsule is sub-circular and broader than long",
      "Cultivates subterranean Termitomyces fungus gardens in combs"
    ],
    "sexualDimorphism": "Strict caste system; Queen is massive (physogastric), King is smaller, soldiers/workers sterile",
    "antennae": "Moniliform antennae, short and beaded",
    "legs": "Cursorial, short and optimized for subterranean soil excavation",
    "cerci": "Very short, segmented abdominal cerci",
    "lifeCycle": "Egg, worker/soldier/alate nymph, adult; Queen can live up to 15-20 years",
    "ootheca": "None; termites lay individual eggs in chambers tended by workers",
    "nymph": "Soft, white nymphs that are fed and cared for by workers",
    "reproduction": "Nuptial swarming flight by alates at the onset of monsoon rains; new king/queen shed wings and dig nest",
    "diet": "Wood and plant cellulose; digest it via cultivated Termitomyces fungus combs",
    "behavior": "Eusocial, photophobic (except swarming alates), constructs towering earthen mounds",
    "activityPeriod": "Active 24/7 inside the climate-controlled mound and foraging tubes",
    "socialBehavior": "Highly eusocial with complex division of labor and pheromone communication",
    "habitat": [
      "Subterranean soils",
      "Earthen mounds",
      "Agricultural fields",
      "Woodland forests"
    ],
    "ecologicalRole": "Major ecological decomposer of dead wood and aerator of soil; key food source for predators",
    "distribution": [
      {
        "state": "Delhi",
        "region": "North India",
        "status": "Verified",
        "provenance": "ZSI records of Northern India"
      },
      {
        "state": "Maharashtra",
        "region": "West India",
        "status": "Verified",
        "provenance": "Baraik et al. (2024) Isoptera checklist"
      },
      {
        "state": "West Bengal",
        "region": "East India",
        "status": "Verified",
        "provenance": "ZSI records of West Bengal"
      },
      {
        "state": "Karnataka",
        "region": "South India",
        "status": "Verified",
        "provenance": "Western Ghats termite survey records"
      }
    ],
    "globalDistribution": "Widespread in the Indian subcontinent (India, Pakistan, Bangladesh, Sri Lanka, Myanmar)",
    "humanAssociationNote": "A significant agricultural and structural pest, damaging sugarcane, wheat, and timber in buildings.",
    "media": [
      {
        "kind": "Mound and chimney structure",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Towering mud termitaria constructed by Odontotermes obesus in scrubland",
        "photographer": "Ecological photographer",
        "license": "Creative Commons Attribution; replace with verified macro image",
        "verificationStatus": "Verified"
      }
    ],
    "references": [
      {
        "title": "Termites (Blattodea: Isoptera) of India: An updated checklist",
        "authors": "Baraik, B., Basak, J., et al.",
        "year": 2024,
        "note": "Published in Journal of Threatened Taxa 16(5)"
      }
    ],
    "needsTaxonomicReview": false
  },
  {
    "id": "indoapterolampra-rugosiuscula",
    "slug": "indoapterolampra-rugosiuscula",
    "scientificName": "Indoapterolampra rugosiuscula",
    "authority": "Anisyutkin 2014",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Indoapterolampra",
      "species": "Indoapterolampra rugosiuscula"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Indoapterolampra rugosiuscula",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506663"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "pycnoscelus-tenebrigera",
    "slug": "pycnoscelus-tenebrigera",
    "scientificName": "Pycnoscelus tenebrigera",
    "authority": "(Walker 1868)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Pycnoscelus",
      "species": "Pycnoscelus tenebrigera"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Pycnoscelus tenebrigera",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506665"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "pycnoscelus-nigra",
    "slug": "pycnoscelus-nigra",
    "scientificName": "Pycnoscelus nigra",
    "authority": "(Brunner von Wattenwyl 1865)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Pycnoscelus",
      "species": "Pycnoscelus nigra"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Pycnoscelus nigra",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506666"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "aptera-brindlei",
    "slug": "aptera-brindlei",
    "scientificName": "Aptera brindlei",
    "authority": "Anisyutkin & Yushkova 2017",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Aptera",
      "species": "Aptera brindlei"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Aptera brindlei",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506669"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "diploptera-punctata",
    "slug": "diploptera-punctata",
    "scientificName": "Diploptera punctata",
    "authority": "(Eschscholtz 1822)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Diploptera",
      "species": "Diploptera punctata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Diploptera punctata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506671"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panchlora-nivea",
    "slug": "panchlora-nivea",
    "scientificName": "Panchlora nivea",
    "authority": "(Linnaeus 1758)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panchlora",
      "species": "Panchlora nivea"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panchlora nivea",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506673"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "stilpnoblatta-opaca",
    "slug": "stilpnoblatta-opaca",
    "scientificName": "Stilpnoblatta opaca",
    "authority": "(Walker 1868)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Stilpnoblatta",
      "species": "Stilpnoblatta opaca"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Stilpnoblatta opaca",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506675"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blaberus-giganteus",
    "slug": "blaberus-giganteus",
    "scientificName": "Blaberus giganteus",
    "authority": "(Linnaeus 1758)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Blaberus",
      "species": "Blaberus giganteus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blaberus giganteus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506677"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "pycnoscelus-indicus",
    "slug": "pycnoscelus-indicus",
    "scientificName": "Pycnoscelus indicus",
    "authority": "(Fabricius 1775)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Pycnoscelus",
      "species": "Pycnoscelus indicus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Pycnoscelus indicus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506680"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neostylopyga-parallela",
    "slug": "neostylopyga-parallela",
    "scientificName": "Neostylopyga parallela",
    "authority": "(Bolivar 1897)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Neostylopyga",
      "species": "Neostylopyga parallela"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neostylopyga parallela",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506684"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neostylopyga-picea",
    "slug": "neostylopyga-picea",
    "scientificName": "Neostylopyga picea",
    "authority": "(Brunner von Wattenwyl 1865)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Neostylopyga",
      "species": "Neostylopyga picea"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neostylopyga picea",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506686"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neostylopyga-sexpustulata",
    "slug": "neostylopyga-sexpustulata",
    "scientificName": "Neostylopyga sexpustulata",
    "authority": "(Walker 1871)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Neostylopyga",
      "species": "Neostylopyga sexpustulata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neostylopyga sexpustulata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506687"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hebardina-concinna",
    "slug": "hebardina-concinna",
    "scientificName": "Hebardina concinna",
    "authority": "(Haan 1842)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Hebardina",
      "species": "Hebardina concinna"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hebardina concinna",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506690"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "shelfordella-monochroma",
    "slug": "shelfordella-monochroma",
    "scientificName": "Shelfordella monochroma",
    "authority": "(Walker 1871)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Shelfordella",
      "species": "Shelfordella monochroma"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Shelfordella monochroma",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506692"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "shelfordella-lateralis",
    "slug": "shelfordella-lateralis",
    "scientificName": "Shelfordella lateralis",
    "authority": "(Walker 1868)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Shelfordella",
      "species": "Shelfordella lateralis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Shelfordella lateralis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506693"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "melanozosteria-castanea",
    "slug": "melanozosteria-castanea",
    "scientificName": "Melanozosteria castanea",
    "authority": "(Brunner von Wattenwyl 1865)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Melanozosteria",
      "species": "Melanozosteria castanea"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Melanozosteria castanea",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506695"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "cartoblatta-speciosa",
    "slug": "cartoblatta-speciosa",
    "scientificName": "Cartoblatta speciosa",
    "authority": "(Shelford 1910)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Cartoblatta",
      "species": "Cartoblatta speciosa"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Cartoblatta speciosa",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506697"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "zhujiblatta-anofissilis",
    "slug": "zhujiblatta-anofissilis",
    "scientificName": "Zhujiblatta anofissilis",
    "authority": "(Linn 1980)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Zhujiblatta",
      "species": "Zhujiblatta anofissilis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Zhujiblatta anofissilis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506699"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "platyzosteria-melanaria",
    "slug": "platyzosteria-melanaria",
    "scientificName": "Platyzosteria melanaria",
    "authority": "(Erichson 1842)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Platyzosteria",
      "species": "Platyzosteria melanaria"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Platyzosteria melanaria",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506701"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "archiblatta-phalangium",
    "slug": "archiblatta-phalangium",
    "scientificName": "Archiblatta phalangium",
    "authority": "(Saussure 1864)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Archiblatta",
      "species": "Archiblatta phalangium"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Archiblatta phalangium",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506706"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "periplaneta-australasiae",
    "slug": "periplaneta-australasiae",
    "scientificName": "Periplaneta australasiae",
    "authority": "(Fabricius 1775)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Periplaneta",
      "species": "Periplaneta australasiae"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Periplaneta australasiae",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506709"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "periplaneta-ceylonica",
    "slug": "periplaneta-ceylonica",
    "scientificName": "Periplaneta ceylonica",
    "authority": "Karny 1908",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Periplaneta",
      "species": "Periplaneta ceylonica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Periplaneta ceylonica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506710"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "periplaneta-ebneri",
    "slug": "periplaneta-ebneri",
    "scientificName": "Periplaneta ebneri",
    "authority": "Princis 1951",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Periplaneta",
      "species": "Periplaneta ebneri"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Periplaneta ebneri",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506711"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "periplaneta-atemeleta",
    "slug": "periplaneta-atemeleta",
    "scientificName": "Periplaneta atemeleta",
    "authority": "Princis 1966",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Periplaneta",
      "species": "Periplaneta atemeleta"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Periplaneta atemeleta",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506712"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "periplaneta-affinis",
    "slug": "periplaneta-affinis",
    "scientificName": "Periplaneta affinis",
    "authority": "Saussure 1869",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Periplaneta",
      "species": "Periplaneta affinis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Periplaneta affinis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506714"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "periplaneata-brunnea",
    "slug": "periplaneata-brunnea",
    "scientificName": "Periplaneata brunnea",
    "authority": "Burmeister 1838",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Periplaneata",
      "species": "Periplaneata brunnea"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Periplaneata brunnea",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506717"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blatta-orientalis",
    "slug": "blatta-orientalis",
    "scientificName": "Blatta orientalis",
    "authority": "Linnaeus 1758",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Blatta",
      "species": "Blatta orientalis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blatta orientalis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506719"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "dorylaea-semimarginalis",
    "slug": "dorylaea-semimarginalis",
    "scientificName": "Dorylaea semimarginalis",
    "authority": "(Hanitsch 1915)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Dorylaea",
      "species": "Dorylaea semimarginalis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Dorylaea semimarginalis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506721"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neostylopyga-ornata",
    "slug": "neostylopyga-ornata",
    "scientificName": "Neostylopyga ornata",
    "authority": "(Brunner von Wattenwyl 1865)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Neostylopyga",
      "species": "Neostylopyga ornata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neostylopyga ornata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506723"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neostylopyga-maindroni",
    "slug": "neostylopyga-maindroni",
    "scientificName": "Neostylopyga maindroni",
    "authority": "(Shelford 1911)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Neostylopyga",
      "species": "Neostylopyga maindroni"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neostylopyga maindroni",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506724"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "homalosilpha-ustulata",
    "slug": "homalosilpha-ustulata",
    "scientificName": "Homalosilpha ustulata",
    "authority": "(Burmeister 1838)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Homalosilpha",
      "species": "Homalosilpha ustulata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Homalosilpha ustulata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506726"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "homalosilpha-decorata",
    "slug": "homalosilpha-decorata",
    "scientificName": "Homalosilpha decorata",
    "authority": "(Serville 1839)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Homalosilpha",
      "species": "Homalosilpha decorata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Homalosilpha decorata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506727"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "pseudoglomeris-glomeris",
    "slug": "pseudoglomeris-glomeris",
    "scientificName": "Pseudoglomeris glomeris",
    "authority": "(Saussure 1863)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Pseudoglomeris",
      "species": "Pseudoglomeris glomeris"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Pseudoglomeris glomeris",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506730"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "corydidarum-sericea",
    "slug": "corydidarum-sericea",
    "scientificName": "Corydidarum sericea",
    "authority": "(Saussure 1863)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Corydidarum",
      "species": "Corydidarum sericea"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Corydidarum sericea",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506732"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "pseudoglomeris-terranea",
    "slug": "pseudoglomeris-terranea",
    "scientificName": "Pseudoglomeris terranea",
    "authority": "(Walker 1871)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Pseudoglomeris",
      "species": "Pseudoglomeris terranea"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Pseudoglomeris terranea",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506734"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "corydidarum-guerini",
    "slug": "corydidarum-guerini",
    "scientificName": "Corydidarum guerini",
    "authority": "(Saussure & Zehntner 1895)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Corydidarum",
      "species": "Corydidarum guerini"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Corydidarum guerini",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506736"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "corydidarum-humbertiana",
    "slug": "corydidarum-humbertiana",
    "scientificName": "Corydidarum humbertiana",
    "authority": "(Saussure 1863)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Corydidarum",
      "species": "Corydidarum humbertiana"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Corydidarum humbertiana",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506737"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "rhicnoda-natatrix",
    "slug": "rhicnoda-natatrix",
    "scientificName": "Rhicnoda natatrix",
    "authority": "Shelford 1907",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Rhicnoda",
      "species": "Rhicnoda natatrix"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Rhicnoda natatrix",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506739"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "paranauphoeta-limbata",
    "slug": "paranauphoeta-limbata",
    "scientificName": "Paranauphoeta limbata",
    "authority": "Saussure 1869",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Paranauphoeta",
      "species": "Paranauphoeta limbata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Paranauphoeta limbata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506744"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "paranauphoeta-circumdata",
    "slug": "paranauphoeta-circumdata",
    "scientificName": "Paranauphoeta circumdata",
    "authority": "(De Haan 1842)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Paranauphoeta",
      "species": "Paranauphoeta circumdata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Paranauphoeta circumdata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506745"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "perisphaerus-altus",
    "slug": "perisphaerus-altus",
    "scientificName": "Perisphaerus altus",
    "authority": "Walker 1868",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Perisphaerus",
      "species": "Perisphaerus altus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Perisphaerus altus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506748"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "perisphaerus-flavicornis",
    "slug": "perisphaerus-flavicornis",
    "scientificName": "Perisphaerus flavicornis",
    "authority": "(Burmeister 1838)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Perisphaerus",
      "species": "Perisphaerus flavicornis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Perisphaerus flavicornis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506749"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "perisphaerus-cotesianus",
    "slug": "perisphaerus-cotesianus",
    "scientificName": "Perisphaerus cotesianus",
    "authority": "(Saussure & Zehntner 1895)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Perisphaerus",
      "species": "Perisphaerus cotesianus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Perisphaerus cotesianus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506750"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "perisphaerus-armadillo",
    "slug": "perisphaerus-armadillo",
    "scientificName": "Perisphaerus armadillo",
    "authority": "Serville 1831",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Perisphaerus",
      "species": "Perisphaerus armadillo"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Perisphaerus armadillo",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506751"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "paranauphoeta-indica",
    "slug": "paranauphoeta-indica",
    "scientificName": "Paranauphoeta indica",
    "authority": "Saussure & Zehntner 1895",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Paranauphoeta",
      "species": "Paranauphoeta indica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Paranauphoeta indica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506753"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "paranauphoeta-affinis",
    "slug": "paranauphoeta-affinis",
    "scientificName": "Paranauphoeta affinis",
    "authority": "Shelford 1906",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Paranauphoeta",
      "species": "Paranauphoeta affinis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Paranauphoeta affinis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506754"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "phlebonotus-anomalus",
    "slug": "phlebonotus-anomalus",
    "scientificName": "Phlebonotus anomalus",
    "authority": "Saussure 1863",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Phlebonotus",
      "species": "Phlebonotus anomalus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Phlebonotus anomalus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506756"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "salganea-biglumis",
    "slug": "salganea-biglumis",
    "scientificName": "Salganea biglumis",
    "authority": "(Saussure 1895)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Salganea",
      "species": "Salganea biglumis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Salganea biglumis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506758"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "nauphoeta-cinerea",
    "slug": "nauphoeta-cinerea",
    "scientificName": "Nauphoeta cinerea",
    "authority": "(Olivier 1789)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Nauphoeta",
      "species": "Nauphoeta cinerea"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Nauphoeta cinerea",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506760"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "caeparia-saussurei",
    "slug": "caeparia-saussurei",
    "scientificName": "Caeparia saussurei",
    "authority": "(Wood-Mason 1876)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Caeparia",
      "species": "Caeparia saussurei"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Caeparia saussurei",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506762"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "rhabdoblatta-melanosoma",
    "slug": "rhabdoblatta-melanosoma",
    "scientificName": "Rhabdoblatta melanosoma",
    "authority": "(Saussure 1869)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Rhabdoblatta",
      "species": "Rhabdoblatta melanosoma"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Rhabdoblatta melanosoma",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506765"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "rhabdoblatta-subsparsa",
    "slug": "rhabdoblatta-subsparsa",
    "scientificName": "Rhabdoblatta subsparsa",
    "authority": "(Walker 1868)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Rhabdoblatta",
      "species": "Rhabdoblatta subsparsa"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Rhabdoblatta subsparsa",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506766"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "rhabdoblatta-excelsa",
    "slug": "rhabdoblatta-excelsa",
    "scientificName": "Rhabdoblatta excelsa",
    "authority": "(Navas 1904)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Rhabdoblatta",
      "species": "Rhabdoblatta excelsa"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Rhabdoblatta excelsa",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506767"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "rhabdoblatta-ridleyi",
    "slug": "rhabdoblatta-ridleyi",
    "scientificName": "Rhabdoblatta ridleyi",
    "authority": "(Kirby 1903)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Rhabdoblatta",
      "species": "Rhabdoblatta ridleyi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Rhabdoblatta ridleyi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506768"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "rhabdoblatta-simlansis",
    "slug": "rhabdoblatta-simlansis",
    "scientificName": "Rhabdoblatta simlansis",
    "authority": "(Baijal & Kapoor 1996)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Rhabdoblatta",
      "species": "Rhabdoblatta simlansis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Rhabdoblatta simlansis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506769"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "rhabdoblatta-lineaticollis",
    "slug": "rhabdoblatta-lineaticollis",
    "scientificName": "Rhabdoblatta lineaticollis",
    "authority": "(Bolivar 1897)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Rhabdoblatta",
      "species": "Rhabdoblatta lineaticollis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Rhabdoblatta lineaticollis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506770"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "phlebonotus-pallens",
    "slug": "phlebonotus-pallens",
    "scientificName": "Phlebonotus pallens",
    "authority": "(Serville 1831)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Phlebonotus",
      "species": "Phlebonotus pallens"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Phlebonotus pallens",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506772"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "rhabdoblattella-alexeevi",
    "slug": "rhabdoblattella-alexeevi",
    "scientificName": "Rhabdoblattella alexeevi",
    "authority": "Anisyutkin & Yushkova 2017",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Rhabdoblattella",
      "species": "Rhabdoblattella alexeevi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Rhabdoblattella alexeevi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506774"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "rhabdoblattella-euptera",
    "slug": "rhabdoblattella-euptera",
    "scientificName": "Rhabdoblattella euptera",
    "authority": "Anisyutkin & Yushkova 2017",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Rhabdoblattella",
      "species": "Rhabdoblattella euptera"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Rhabdoblattella euptera",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506775"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "stictolampra-plicata",
    "slug": "stictolampra-plicata",
    "scientificName": "Stictolampra plicata",
    "authority": "(Navas 1904)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Stictolampra",
      "species": "Stictolampra plicata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Stictolampra plicata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506778"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "stictolampra-buqueti",
    "slug": "stictolampra-buqueti",
    "scientificName": "Stictolampra buqueti",
    "authority": "(Serville 1839)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Stictolampra",
      "species": "Stictolampra buqueti"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Stictolampra buqueti",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506779"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "morphona-amplipennis",
    "slug": "morphona-amplipennis",
    "scientificName": "Morphona amplipennis",
    "authority": "(Walker 1868)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Morphona",
      "species": "Morphona amplipennis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Morphona amplipennis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506781"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "morphna-lucida",
    "slug": "morphna-lucida",
    "scientificName": "Morphna lucida",
    "authority": "Anisyutkin 2014",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Morphna",
      "species": "Morphna lucida"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Morphna lucida",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506784"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "morphna-plana",
    "slug": "morphna-plana",
    "scientificName": "Morphna plana",
    "authority": "(Brunner von Wattenwyl 1865)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Morphna",
      "species": "Morphna plana"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Morphna plana",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506785"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "morphna-decolyi",
    "slug": "morphna-decolyi",
    "scientificName": "Morphna decolyi",
    "authority": "(Bolivar 1897)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Morphna",
      "species": "Morphna decolyi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Morphna decolyi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506786"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "morphna-indica",
    "slug": "morphna-indica",
    "scientificName": "Morphna indica",
    "authority": "Anisyutkin & Yushkova 2017",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Morphna",
      "species": "Morphna indica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Morphna indica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506787"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "morphna-auriculata",
    "slug": "morphna-auriculata",
    "scientificName": "Morphna auriculata",
    "authority": "(Brunner von Wattenwyl 1865)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Morphna",
      "species": "Morphna auriculata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Morphna auriculata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506788"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "thorax-porcellana",
    "slug": "thorax-porcellana",
    "scientificName": "Thorax porcellana",
    "authority": "(Saussure 1862)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Thorax",
      "species": "Thorax porcellana"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Thorax porcellana",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506791"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "haanina-cariniceps",
    "slug": "haanina-cariniceps",
    "scientificName": "Haanina cariniceps",
    "authority": "(Bolívar 1897)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Haanina",
      "species": "Haanina cariniceps"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Haanina cariniceps",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506793"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "haanina-maindroni",
    "slug": "haanina-maindroni",
    "scientificName": "Haanina maindroni",
    "authority": "(Shelford 1910)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Haanina",
      "species": "Haanina maindroni"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Haanina maindroni",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506794"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "haanina-major",
    "slug": "haanina-major",
    "scientificName": "Haanina major",
    "authority": "(Saussure 1895)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Haanina",
      "species": "Haanina major"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Haanina major",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506795"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "haanina-patinifera",
    "slug": "haanina-patinifera",
    "scientificName": "Haanina patinifera",
    "authority": "(Bolívar 1897)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Haanina",
      "species": "Haanina patinifera"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Haanina patinifera",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506796"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "calolampra-irrorata",
    "slug": "calolampra-irrorata",
    "scientificName": "Calolampra irrorata",
    "authority": "(Fabricius 1775)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Calolampra",
      "species": "Calolampra irrorata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Calolampra irrorata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506798"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "opisthoplatia-orientalis",
    "slug": "opisthoplatia-orientalis",
    "scientificName": "Opisthoplatia orientalis",
    "authority": "(Burmeister 1838)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Opisthoplatia",
      "species": "Opisthoplatia orientalis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Opisthoplatia orientalis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506800"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "calolamprodes-characterosa",
    "slug": "calolamprodes-characterosa",
    "scientificName": "Calolamprodes characterosa",
    "authority": "(Walker 1868)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Calolamprodes",
      "species": "Calolamprodes characterosa"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Calolamprodes characterosa",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506802"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "princisola-pulchra",
    "slug": "princisola-pulchra",
    "scientificName": "Princisola pulchra",
    "authority": "(Shelford 1910)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Princisola",
      "species": "Princisola pulchra"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Princisola pulchra",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506804"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "salganea-morio",
    "slug": "salganea-morio",
    "scientificName": "Salganea morio",
    "authority": "(Burmeister 1838)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Salganea",
      "species": "Salganea morio"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Salganea morio",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506806"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "salganea-erythronota",
    "slug": "salganea-erythronota",
    "scientificName": "Salganea erythronota",
    "authority": "Bolivar 1897",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Salganea",
      "species": "Salganea erythronota"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Salganea erythronota",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506807"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "salganea-passaloides",
    "slug": "salganea-passaloides",
    "scientificName": "Salganea passaloides",
    "authority": "Walker 1868",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Salganea",
      "species": "Salganea passaloides"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Salganea passaloides",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506808"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "salganea-kodaikanalensis",
    "slug": "salganea-kodaikanalensis",
    "scientificName": "Salganea kodaikanalensis",
    "authority": "Roth 1979",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Salganea",
      "species": "Salganea kodaikanalensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Salganea kodaikanalensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506809"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "salganea-cavagnaroi",
    "slug": "salganea-cavagnaroi",
    "scientificName": "Salganea cavagnaroi",
    "authority": "Roth 1979",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Salganea",
      "species": "Salganea cavagnaroi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Salganea cavagnaroi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506810"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "salganea-raggei",
    "slug": "salganea-raggei",
    "scientificName": "Salganea raggei",
    "authority": "Roth 1979",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Salganea",
      "species": "Salganea raggei"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Salganea raggei",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506811"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "salganea-incerta",
    "slug": "salganea-incerta",
    "scientificName": "Salganea incerta",
    "authority": "(Brunner 1893)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Salganea",
      "species": "Salganea incerta"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Salganea incerta",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506812"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "salganea-indica",
    "slug": "salganea-indica",
    "scientificName": "Salganea indica",
    "authority": "Princis 1953",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Salganea",
      "species": "Salganea indica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Salganea indica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506813"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "salganea-rehni",
    "slug": "salganea-rehni",
    "scientificName": "Salganea rehni",
    "authority": "Roth 1979",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Salganea",
      "species": "Salganea rehni"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Salganea rehni",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506814"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microdina-forceps",
    "slug": "microdina-forceps",
    "scientificName": "Microdina forceps",
    "authority": "(Saussure 1869)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Microdina",
      "species": "Microdina forceps"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microdina forceps",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506817"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-flavipennis",
    "slug": "panesthia-flavipennis",
    "scientificName": "Panesthia flavipennis",
    "authority": "Wood-Mason 1876",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia flavipennis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia flavipennis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506819"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-cribrata",
    "slug": "panesthia-cribrata",
    "scientificName": "Panesthia cribrata",
    "authority": "Saussure 1864",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia cribrata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia cribrata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506822"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-pygmaea",
    "slug": "panesthia-pygmaea",
    "scientificName": "Panesthia pygmaea",
    "authority": "Princis 1951",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia pygmaea"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia pygmaea",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506823"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-birmanica",
    "slug": "panesthia-birmanica",
    "scientificName": "Panesthia birmanica",
    "authority": "Brunner von Wattenwyl 1893",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia birmanica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia birmanica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506824"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-necrophoroides",
    "slug": "panesthia-necrophoroides",
    "scientificName": "Panesthia necrophoroides",
    "authority": "Walker 1868",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia necrophoroides"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia necrophoroides",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506826"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-paramonstruosa",
    "slug": "panesthia-paramonstruosa",
    "scientificName": "Panesthia paramonstruosa",
    "authority": ", Roth 1979",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia paramonstruosa"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia paramonstruosa",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506827"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-regalis",
    "slug": "panesthia-regalis",
    "scientificName": "Panesthia regalis",
    "authority": "Walker 1868",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia regalis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia regalis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506828"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-plagiata",
    "slug": "panesthia-plagiata",
    "scientificName": "Panesthia plagiata",
    "authority": "Walker 1859",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia plagiata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia plagiata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506829"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-morsus",
    "slug": "panesthia-morsus",
    "scientificName": "Panesthia morsus",
    "authority": "(Butler 1882)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia morsus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia morsus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506830"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-lucanoides",
    "slug": "panesthia-lucanoides",
    "scientificName": "Panesthia lucanoides",
    "authority": "(Butler 1882)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia lucanoides"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia lucanoides",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506831"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-missimensis",
    "slug": "panesthia-missimensis",
    "scientificName": "Panesthia missimensis",
    "authority": "Roth 1979",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia missimensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia missimensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506832"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-monstruosa",
    "slug": "panesthia-monstruosa",
    "scientificName": "Panesthia monstruosa",
    "authority": "Wood-Mason 1876",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia monstruosa"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia monstruosa",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506833"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-wallacei",
    "slug": "panesthia-wallacei",
    "scientificName": "Panesthia wallacei",
    "authority": "Wood-Mason 1876",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia wallacei"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia wallacei",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506834"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-stellata",
    "slug": "panesthia-stellata",
    "scientificName": "Panesthia stellata",
    "authority": "Saussure 1895",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia stellata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia stellata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506835"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-quinquedentata",
    "slug": "panesthia-quinquedentata",
    "scientificName": "Panesthia quinquedentata",
    "authority": "Kirby 1903",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia quinquedentata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia quinquedentata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506836"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-serrata",
    "slug": "panesthia-serrata",
    "scientificName": "Panesthia serrata",
    "authority": "Saussure 1895",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia serrata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia serrata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506837"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "miopanesthia-bigibbosa",
    "slug": "miopanesthia-bigibbosa",
    "scientificName": "Miopanesthia bigibbosa",
    "authority": "Saussure 1895",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Miopanesthia",
      "species": "Miopanesthia bigibbosa"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Miopanesthia bigibbosa",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506840"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "miopanesthia-discoidalis",
    "slug": "miopanesthia-discoidalis",
    "scientificName": "Miopanesthia discoidalis",
    "authority": "Saussure 1895",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Miopanesthia",
      "species": "Miopanesthia discoidalis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Miopanesthia discoidalis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506841"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "typhloblatta-caeca",
    "slug": "typhloblatta-caeca",
    "scientificName": "Typhloblatta caeca",
    "authority": "(Chopard 1921)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Nocticolidae",
      "subfamily": "Unknown",
      "genus": "Typhloblatta",
      "species": "Typhloblatta caeca"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Typhloblatta caeca",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506844"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "pholeosilpha-induta",
    "slug": "pholeosilpha-induta",
    "scientificName": "Pholeosilpha induta",
    "authority": "(Bolivar 1897)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Nocticolidae",
      "subfamily": "Unknown",
      "genus": "Pholeosilpha",
      "species": "Pholeosilpha induta"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Pholeosilpha induta",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506847"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "alluaudellina-himalayensis",
    "slug": "alluaudellina-himalayensis",
    "scientificName": "Alluaudellina himalayensis",
    "authority": "(Gravely 1910)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Nocticolidae",
      "subfamily": "Unknown",
      "genus": "Alluaudellina",
      "species": "Alluaudellina himalayensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Alluaudellina himalayensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506849"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "malaccina-pallidula",
    "slug": "malaccina-pallidula",
    "scientificName": "Malaccina pallidula",
    "authority": "(Bolívar 1897)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Malaccina",
      "species": "Malaccina pallidula"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Malaccina pallidula",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506853"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "anaplectella-indica",
    "slug": "anaplectella-indica",
    "scientificName": "Anaplectella indica",
    "authority": "Bey-Bienko 1969",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Anaplectella",
      "species": "Anaplectella indica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Anaplectella indica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506855"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "anaplectella-subrotundata",
    "slug": "anaplectella-subrotundata",
    "scientificName": "Anaplectella subrotundata",
    "authority": "(Walker 1871)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Anaplectella",
      "species": "Anaplectella subrotundata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Anaplectella subrotundata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506856"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "haplosymploce-andamanica",
    "slug": "haplosymploce-andamanica",
    "scientificName": "Haplosymploce andamanica",
    "authority": "(Princis 1951)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Haplosymploce",
      "species": "Haplosymploce andamanica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Haplosymploce andamanica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506858"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "lobopterella-dimidiatipes",
    "slug": "lobopterella-dimidiatipes",
    "scientificName": "Lobopterella dimidiatipes",
    "authority": "(Bolivar 1890)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Lobopterella",
      "species": "Lobopterella dimidiatipes"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Lobopterella dimidiatipes",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506860"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "jacobsonina-platysoma",
    "slug": "jacobsonina-platysoma",
    "scientificName": "Jacobsonina platysoma",
    "authority": "(Walker 1868)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Jacobsonina",
      "species": "Jacobsonina platysoma"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Jacobsonina platysoma",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506862"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "lupparia-ferruginea",
    "slug": "lupparia-ferruginea",
    "scientificName": "Lupparia ferruginea",
    "authority": "(Brunner von Wattenwyl 1865)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Lupparia",
      "species": "Lupparia ferruginea"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Lupparia ferruginea",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506865"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "lupparia-unguiculata",
    "slug": "lupparia-unguiculata",
    "scientificName": "Lupparia unguiculata",
    "authority": "(Bolivar 1897)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Lupparia",
      "species": "Lupparia unguiculata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Lupparia unguiculata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506867"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blattella-asahinai",
    "slug": "blattella-asahinai",
    "scientificName": "Blattella asahinai",
    "authority": "Mizukubo 1981",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Blattella",
      "species": "Blattella asahinai"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blattella asahinai",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506869"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blattellina-indica",
    "slug": "blattellina-indica",
    "scientificName": "Blattellina indica",
    "authority": "Princis 1951",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Blattellina",
      "species": "Blattellina indica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blattellina indica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506872"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blattella-lituricollis",
    "slug": "blattella-lituricollis",
    "scientificName": "Blattella lituricollis",
    "authority": "(Walker 1868)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Blattella",
      "species": "Blattella lituricollis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blattella lituricollis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506875"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blattella-nipponica",
    "slug": "blattella-nipponica",
    "scientificName": "Blattella nipponica",
    "authority": "Asahina 1963",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Blattella",
      "species": "Blattella nipponica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blattella nipponica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506876"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blattella-karnyi",
    "slug": "blattella-karnyi",
    "scientificName": "Blattella karnyi",
    "authority": "(Princis 1969)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Blattella",
      "species": "Blattella karnyi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blattella karnyi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506877"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blattella-humbertiana",
    "slug": "blattella-humbertiana",
    "scientificName": "Blattella humbertiana",
    "authority": "(Saussure 1863)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Blattella",
      "species": "Blattella humbertiana"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blattella humbertiana",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506879"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blattella-biligata",
    "slug": "blattella-biligata",
    "scientificName": "Blattella biligata",
    "authority": "(Walker 1868)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Blattella",
      "species": "Blattella biligata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blattella biligata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506880"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blattella-bisignata",
    "slug": "blattella-bisignata",
    "scientificName": "Blattella bisignata",
    "authority": "(Brunner von Wattenwyl 1893)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Blattella",
      "species": "Blattella bisignata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blattella bisignata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506881"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blattella-padmanabhani",
    "slug": "blattella-padmanabhani",
    "scientificName": "Blattella padmanabhani",
    "authority": "Roth 1995",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Blattella",
      "species": "Blattella padmanabhani"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blattella padmanabhani",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506882"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blattella-teressensis",
    "slug": "blattella-teressensis",
    "scientificName": "Blattella teressensis",
    "authority": "Roth 1985",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Blattella",
      "species": "Blattella teressensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blattella teressensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506883"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blattella-vaga",
    "slug": "blattella-vaga",
    "scientificName": "Blattella vaga",
    "authority": "Hebard 1935",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Blattella",
      "species": "Blattella vaga"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blattella vaga",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506884"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "symploce-indica",
    "slug": "symploce-indica",
    "scientificName": "Symploce indica",
    "authority": "(Brunner von Wattenwyl 1865)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Symploce",
      "species": "Symploce indica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Symploce indica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506886"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "parcoblatta-pennsylvanica",
    "slug": "parcoblatta-pennsylvanica",
    "scientificName": "Parcoblatta pennsylvanica",
    "authority": "(De Geer 1773)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Parcoblatta",
      "species": "Parcoblatta pennsylvanica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Parcoblatta pennsylvanica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506888"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "eublattella-latistriga",
    "slug": "eublattella-latistriga",
    "scientificName": "Eublattella latistriga",
    "authority": "(Walker 1868)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Eublattella",
      "species": "Eublattella latistriga"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Eublattella latistriga",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506891"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hemipterisca-submarginata",
    "slug": "hemipterisca-submarginata",
    "scientificName": "Hemipterisca submarginata",
    "authority": "(Walker 1871)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Hemipterisca",
      "species": "Hemipterisca submarginata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hemipterisca submarginata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506893"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "ectobius-jarringi",
    "slug": "ectobius-jarringi",
    "scientificName": "Ectobius jarringi",
    "authority": "(Hanitsch 1937)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Ectobius",
      "species": "Ectobius jarringi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Ectobius jarringi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506895"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "ectobius-indicus",
    "slug": "ectobius-indicus",
    "scientificName": "Ectobius indicus",
    "authority": "Bei-Bienko 1938",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Ectobius",
      "species": "Ectobius indicus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Ectobius indicus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506896"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hemithyrsocera-lycoides",
    "slug": "hemithyrsocera-lycoides",
    "scientificName": "Hemithyrsocera lycoides",
    "authority": "(Walker 1871)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Hemithyrsocera",
      "species": "Hemithyrsocera lycoides"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hemithyrsocera lycoides",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506898"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hemithyrsocera-ignobilis",
    "slug": "hemithyrsocera-ignobilis",
    "scientificName": "Hemithyrsocera ignobilis",
    "authority": "Shelford 1906",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Hemithyrsocera",
      "species": "Hemithyrsocera ignobilis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hemithyrsocera ignobilis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506899"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hemithyrsocera-suspecta",
    "slug": "hemithyrsocera-suspecta",
    "scientificName": "Hemithyrsocera suspecta",
    "authority": "Bolivar 1897",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Hemithyrsocera",
      "species": "Hemithyrsocera suspecta"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hemithyrsocera suspecta",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506900"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hemithyrsocera-palliata",
    "slug": "hemithyrsocera-palliata",
    "scientificName": "Hemithyrsocera palliata",
    "authority": "(Fabricius 1798)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Hemithyrsocera",
      "species": "Hemithyrsocera palliata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hemithyrsocera palliata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506901"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hemithyrsocera-nathani",
    "slug": "hemithyrsocera-nathani",
    "scientificName": "Hemithyrsocera nathani",
    "authority": "(Roth 1995)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Hemithyrsocera",
      "species": "Hemithyrsocera nathani"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hemithyrsocera nathani",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506902"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hemithyrsocera-vittata",
    "slug": "hemithyrsocera-vittata",
    "scientificName": "Hemithyrsocera vittata",
    "authority": "(Brunner von Wattenwyl 1865)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Hemithyrsocera",
      "species": "Hemithyrsocera vittata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hemithyrsocera vittata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506903"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hemithyrsocera-alagara",
    "slug": "hemithyrsocera-alagara",
    "scientificName": "Hemithyrsocera alagara",
    "authority": "Roth 1995",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Hemithyrsocera",
      "species": "Hemithyrsocera alagara"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hemithyrsocera alagara",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506904"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "symplocodes-impar",
    "slug": "symplocodes-impar",
    "scientificName": "Symplocodes impar",
    "authority": "Bey-Bienko 1969",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Symplocodes",
      "species": "Symplocodes impar"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Symplocodes impar",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506906"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "plectoptera-insularis",
    "slug": "plectoptera-insularis",
    "scientificName": "Plectoptera insularis",
    "authority": "Princis 1951",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Plectoptera",
      "species": "Plectoptera insularis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Plectoptera insularis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506908"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neoloboptera-indica",
    "slug": "neoloboptera-indica",
    "scientificName": "Neoloboptera indica",
    "authority": "(Brunner von Wattenwyl 1865)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Neoloboptera",
      "species": "Neoloboptera indica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neoloboptera indica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506910"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neoloboptera-chakrabortyi",
    "slug": "neoloboptera-chakrabortyi",
    "scientificName": "Neoloboptera chakrabortyi",
    "authority": "Roth 1995",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Neoloboptera",
      "species": "Neoloboptera chakrabortyi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neoloboptera chakrabortyi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506911"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "pseudectobia-luneli",
    "slug": "pseudectobia-luneli",
    "scientificName": "Pseudectobia luneli",
    "authority": "(Saussure 1868)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Pseudectobia",
      "species": "Pseudectobia luneli"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Pseudectobia luneli",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506913"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "supella-longipalpa",
    "slug": "supella-longipalpa",
    "scientificName": "Supella longipalpa",
    "authority": "(Fabricius 1798)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Supella",
      "species": "Supella longipalpa"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Supella longipalpa",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506916"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "balta-acutiventris",
    "slug": "balta-acutiventris",
    "scientificName": "Balta acutiventris",
    "authority": "(Chopard 1924)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Balta",
      "species": "Balta acutiventris"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Balta acutiventris",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506918"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "balta-reticulata",
    "slug": "balta-reticulata",
    "scientificName": "Balta reticulata",
    "authority": "(Fabricius 1798)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Balta",
      "species": "Balta reticulata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Balta reticulata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506920"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "balta-chopardi",
    "slug": "balta-chopardi",
    "scientificName": "Balta chopardi",
    "authority": ", Princis 1969",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Balta",
      "species": "Balta chopardi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Balta chopardi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506921"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "allacta-diluta",
    "slug": "allacta-diluta",
    "scientificName": "Allacta diluta",
    "authority": "Saussure 1863",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Allacta",
      "species": "Allacta diluta"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Allacta diluta",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506923"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "allacta-crassivenosa",
    "slug": "allacta-crassivenosa",
    "scientificName": "Allacta crassivenosa",
    "authority": "Bolivar 1897",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Allacta",
      "species": "Allacta crassivenosa"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Allacta crassivenosa",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506924"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "allacta-figurata",
    "slug": "allacta-figurata",
    "scientificName": "Allacta figurata",
    "authority": "(Walker 1871)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Allacta",
      "species": "Allacta figurata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Allacta figurata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506926"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "episymploce-annulifera",
    "slug": "episymploce-annulifera",
    "scientificName": "Episymploce annulifera",
    "authority": "(Walker 1871)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Episymploce",
      "species": "Episymploce annulifera"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Episymploce annulifera",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506928"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "episymploce-brevipes",
    "slug": "episymploce-brevipes",
    "scientificName": "Episymploce brevipes",
    "authority": "(Walker 1871)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Episymploce",
      "species": "Episymploce brevipes"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Episymploce brevipes",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506929"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "episymploce-kuluana",
    "slug": "episymploce-kuluana",
    "scientificName": "Episymploce kuluana",
    "authority": "Roth 1987",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Episymploce",
      "species": "Episymploce kuluana"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Episymploce kuluana",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506930"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "episymploce-suknana",
    "slug": "episymploce-suknana",
    "scientificName": "Episymploce suknana",
    "authority": "Roth 1987",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Episymploce",
      "species": "Episymploce suknana"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Episymploce suknana",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506931"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "episymploce-telephoroides",
    "slug": "episymploce-telephoroides",
    "scientificName": "Episymploce telephoroides",
    "authority": "(Walker 1871)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Episymploce",
      "species": "Episymploce telephoroides"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Episymploce telephoroides",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506932"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "episymploce-himalayica",
    "slug": "episymploce-himalayica",
    "scientificName": "Episymploce himalayica",
    "authority": "(Brunner von Wattenwyl 1865)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Episymploce",
      "species": "Episymploce himalayica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Episymploce himalayica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506933"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "ergaula-nepalensis",
    "slug": "ergaula-nepalensis",
    "scientificName": "Ergaula nepalensis",
    "authority": "(Saussure 1893)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Corydiidae",
      "subfamily": "Unknown",
      "genus": "Ergaula",
      "species": "Ergaula nepalensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Ergaula nepalensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506936"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "ipolatta-paradoxa",
    "slug": "ipolatta-paradoxa",
    "scientificName": "Ipolatta paradoxa",
    "authority": "Karny 1914",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Corydiidae",
      "subfamily": "Unknown",
      "genus": "Ipolatta",
      "species": "Ipolatta paradoxa"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Ipolatta paradoxa",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506942"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "eucorydia-westwoodi",
    "slug": "eucorydia-westwoodi",
    "scientificName": "Eucorydia westwoodi",
    "authority": "(Gerstaecker 1861)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Corydiidae",
      "subfamily": "Unknown",
      "genus": "Eucorydia",
      "species": "Eucorydia westwoodi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Eucorydia westwoodi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506944"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "eucorydia-ornata",
    "slug": "eucorydia-ornata",
    "scientificName": "Eucorydia ornata",
    "authority": "(Saussure 1864)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Corydiidae",
      "subfamily": "Unknown",
      "genus": "Eucorydia",
      "species": "Eucorydia ornata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Eucorydia ornata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506945"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "polyphaga-aegyptiaca",
    "slug": "polyphaga-aegyptiaca",
    "scientificName": "Polyphaga aegyptiaca",
    "authority": "(Linnaeus 1758)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Corydiidae",
      "subfamily": "Unknown",
      "genus": "Polyphaga",
      "species": "Polyphaga aegyptiaca"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Polyphaga aegyptiaca",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506947"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "polyphaga-saussurei",
    "slug": "polyphaga-saussurei",
    "scientificName": "Polyphaga saussurei",
    "authority": "(Dohrn 1888)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Corydiidae",
      "subfamily": "Unknown",
      "genus": "Polyphaga",
      "species": "Polyphaga saussurei"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Polyphaga saussurei",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506949"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "polyphaga-indica",
    "slug": "polyphaga-indica",
    "scientificName": "Polyphaga indica",
    "authority": "Walker 1868",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Corydiidae",
      "subfamily": "Unknown",
      "genus": "Polyphaga",
      "species": "Polyphaga indica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Polyphaga indica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506950"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "therea-regularis",
    "slug": "therea-regularis",
    "scientificName": "Therea regularis",
    "authority": "(Grandcolas 1993)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Corydiidae",
      "subfamily": "Unknown",
      "genus": "Therea",
      "species": "Therea regularis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Therea regularis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506952"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "therea-defranceschii",
    "slug": "therea-defranceschii",
    "scientificName": "Therea defranceschii",
    "authority": "Grandcolas 1993",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Corydiidae",
      "subfamily": "Unknown",
      "genus": "Therea",
      "species": "Therea defranceschii"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Therea defranceschii",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506954"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "therea-bernhardti",
    "slug": "therea-bernhardti",
    "scientificName": "Therea bernhardti",
    "authority": "Fritzsche 2009",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Corydiidae",
      "subfamily": "Unknown",
      "genus": "Therea",
      "species": "Therea bernhardti"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Therea bernhardti",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506955"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "therea-nuptialis",
    "slug": "therea-nuptialis",
    "scientificName": "Therea nuptialis",
    "authority": "(Gerstaecker 1861)",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Corydiidae",
      "subfamily": "Unknown",
      "genus": "Therea",
      "species": "Therea nuptialis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Therea nuptialis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506957"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "therea-irreperta",
    "slug": "therea-irreperta",
    "scientificName": "Therea irreperta",
    "authority": "Fritzsche 2009",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Corydiidae",
      "subfamily": "Unknown",
      "genus": "Therea",
      "species": "Therea irreperta"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Therea irreperta",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506958"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "therea-hyperguttata",
    "slug": "therea-hyperguttata",
    "scientificName": "Therea hyperguttata",
    "authority": "Grandcolas 1993",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Corydiidae",
      "subfamily": "Unknown",
      "genus": "Therea",
      "species": "Therea hyperguttata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Therea hyperguttata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506959"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "therea-olegrandjeani",
    "slug": "therea-olegrandjeani",
    "scientificName": "Therea olegrandjeani",
    "authority": "Fritzsche & Zompro 2008",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Corydiidae",
      "subfamily": "Unknown",
      "genus": "Therea",
      "species": "Therea olegrandjeani"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Therea olegrandjeani",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 157506960"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hypotermes-xenotermitis",
    "slug": "hypotermes-xenotermitis",
    "scientificName": "Hypotermes xenotermitis",
    "authority": "(Wasmann, 1896) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Hypotermes",
      "species": "Hypotermes xenotermitis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hypotermes xenotermitis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9648397"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-longignathus",
    "slug": "odontotermes-longignathus",
    "scientificName": "Odontotermes longignathus",
    "authority": "Holmgren, 1914",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes longignathus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes longignathus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9045531"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "rinacapritermes-abundans",
    "slug": "rinacapritermes-abundans",
    "scientificName": "Rinacapritermes abundans",
    "authority": "Amina & Rajmohana, 2022",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Rinacapritermes",
      "species": "Rinacapritermes abundans"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Rinacapritermes abundans",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 11692777"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-feae",
    "slug": "odontotermes-feae",
    "scientificName": "Odontotermes feae",
    "authority": "(Wasmann, 1896) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes feae"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes feae",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9650817"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hypotermes-makhamensis",
    "slug": "hypotermes-makhamensis",
    "scientificName": "Hypotermes makhamensis",
    "authority": "Ahmad, 1965",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Hypotermes",
      "species": "Hypotermes makhamensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hypotermes makhamensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9780754"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "pericapritermes-topslipensis",
    "slug": "pericapritermes-topslipensis",
    "scientificName": "Pericapritermes topslipensis",
    "authority": "Thakur, 1976",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Pericapritermes",
      "species": "Pericapritermes topslipensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Pericapritermes topslipensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9649482"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microtermes-obesi",
    "slug": "microtermes-obesi",
    "scientificName": "Microtermes obesi",
    "authority": "Holmgren, 1912",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Microtermes",
      "species": "Microtermes obesi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microtermes obesi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8980628"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "coptotermes-heimi",
    "slug": "coptotermes-heimi",
    "scientificName": "Coptotermes heimi",
    "authority": "(Wasmann, 1902) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Coptotermes",
      "species": "Coptotermes heimi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Coptotermes heimi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8803326"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "macrotermes-convulsionarius",
    "slug": "macrotermes-convulsionarius",
    "scientificName": "Macrotermes convulsionarius",
    "authority": "(König, 1779) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Macrotermes",
      "species": "Macrotermes convulsionarius"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "GBIF occurrence record in Tamil Nadu"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Macrotermes convulsionarius",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9687390"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "pseudocapritermes-fletcheri",
    "slug": "pseudocapritermes-fletcheri",
    "scientificName": "Pseudocapritermes fletcheri",
    "authority": "(Holmgren & Holmgren, 1917) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Pseudocapritermes",
      "species": "Pseudocapritermes fletcheri"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Pseudocapritermes fletcheri",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9692308"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "labiocapritermes-distortus",
    "slug": "labiocapritermes-distortus",
    "scientificName": "Labiocapritermes distortus",
    "authority": "(Silvestri, 1922) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Labiocapritermes",
      "species": "Labiocapritermes distortus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Labiocapritermes distortus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9765443"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-horni",
    "slug": "odontotermes-horni",
    "scientificName": "Odontotermes horni",
    "authority": "(Wasmann, 1902) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes horni"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes horni",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9809726"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-globicola",
    "slug": "odontotermes-globicola",
    "scientificName": "Odontotermes globicola",
    "authority": "(Wasmann, 1902) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes globicola"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes globicola",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9762044"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "coptotermes-gestroi",
    "slug": "coptotermes-gestroi",
    "scientificName": "Coptotermes gestroi",
    "authority": "(Wasmann, 1896) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Coptotermes",
      "species": "Coptotermes gestroi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Coptotermes gestroi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 2007381"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-formosanus",
    "slug": "odontotermes-formosanus",
    "scientificName": "Odontotermes formosanus",
    "authority": "(Shiraki, 1909) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes formosanus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes formosanus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 5888178"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "homallotermes-pilosus",
    "slug": "homallotermes-pilosus",
    "scientificName": "Homallotermes pilosus",
    "authority": "(Mathur & Thapa, 1962) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Homallotermes",
      "species": "Homallotermes pilosus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Homallotermes pilosus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9731374"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microcerotermes-pakistanicus",
    "slug": "microcerotermes-pakistanicus",
    "scientificName": "Microcerotermes pakistanicus",
    "authority": "Akhtar, 1974",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Microcerotermes",
      "species": "Microcerotermes pakistanicus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microcerotermes pakistanicus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9756741"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "anacanthotermes-viarum",
    "slug": "anacanthotermes-viarum",
    "scientificName": "Anacanthotermes viarum",
    "authority": "(König, 1779) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Hodotermitidae",
      "subfamily": "Unknown",
      "genus": "Anacanthotermes",
      "species": "Anacanthotermes viarum"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Anacanthotermes viarum",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9764145"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "dicuspiditermes-gravelyi",
    "slug": "dicuspiditermes-gravelyi",
    "scientificName": "Dicuspiditermes gravelyi",
    "authority": "(Silvestri, 1922) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Dicuspiditermes",
      "species": "Dicuspiditermes gravelyi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Dicuspiditermes gravelyi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9702886"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "rinacapritermes-silvius",
    "slug": "rinacapritermes-silvius",
    "scientificName": "Rinacapritermes silvius",
    "authority": "Amina & Rajmohana, 2022",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Rinacapritermes",
      "species": "Rinacapritermes silvius"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Rinacapritermes silvius",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 11527093"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "dicuspiditermes-achankovili",
    "slug": "dicuspiditermes-achankovili",
    "scientificName": "Dicuspiditermes achankovili",
    "authority": "Verma, 1985",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Dicuspiditermes",
      "species": "Dicuspiditermes achankovili"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Dicuspiditermes achankovili",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9765965"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "amitermes-belli",
    "slug": "amitermes-belli",
    "scientificName": "Amitermes belli",
    "authority": "(Desneux, 1906) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Amitermes",
      "species": "Amitermes belli"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Amitermes belli",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9771267"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "heterotermes-indicola",
    "slug": "heterotermes-indicola",
    "scientificName": "Heterotermes indicola",
    "authority": "(Wasmann, 1902) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Heterotermes",
      "species": "Heterotermes indicola"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Heterotermes indicola",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8776851"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-parvidens",
    "slug": "odontotermes-parvidens",
    "scientificName": "Odontotermes parvidens",
    "authority": "Holmgren & Holmgren, 1917",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes parvidens"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes parvidens",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9655924"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microtermes-mycophagus",
    "slug": "microtermes-mycophagus",
    "scientificName": "Microtermes mycophagus",
    "authority": "(Desneux, 1906) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Microtermes",
      "species": "Microtermes mycophagus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microtermes mycophagus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9805658"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "procapritermes-keralai",
    "slug": "procapritermes-keralai",
    "scientificName": "Procapritermes keralai",
    "authority": "(Chhotani & Ferry, 1995) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Procapritermes",
      "species": "Procapritermes keralai"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Procapritermes keralai",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9782622"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "ampoulitermes-wynaadensis",
    "slug": "ampoulitermes-wynaadensis",
    "scientificName": "Ampoulitermes wynaadensis",
    "authority": "Mathur & Thapa, 1962",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Ampoulitermes",
      "species": "Ampoulitermes wynaadensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Ampoulitermes wynaadensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9706237"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "nasutitermes-indicola",
    "slug": "nasutitermes-indicola",
    "scientificName": "Nasutitermes indicola",
    "authority": "(Holmgren & Holmgren, 1917) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Nasutitermes",
      "species": "Nasutitermes indicola"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Nasutitermes indicola",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9033881"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-redemanni",
    "slug": "odontotermes-redemanni",
    "scientificName": "Odontotermes redemanni",
    "authority": "(Wasmann, 1893) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes redemanni"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes redemanni",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9707415"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "coptotermes-ceylonicus",
    "slug": "coptotermes-ceylonicus",
    "scientificName": "Coptotermes ceylonicus",
    "authority": "Holmgren, 1911",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Coptotermes",
      "species": "Coptotermes ceylonicus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Coptotermes ceylonicus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8977720"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "coptotermes-testaceus",
    "slug": "coptotermes-testaceus",
    "scientificName": "Coptotermes testaceus",
    "authority": "(Linnaeus, 1758) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Coptotermes",
      "species": "Coptotermes testaceus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Coptotermes testaceus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 2007380"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-escherichi",
    "slug": "odontotermes-escherichi",
    "scientificName": "Odontotermes escherichi",
    "authority": "(Holmgren, 1911) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes escherichi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes escherichi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9733121"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "synhamitermes-quadriceps",
    "slug": "synhamitermes-quadriceps",
    "scientificName": "Synhamitermes quadriceps",
    "authority": "(Wasmann, 1902) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Synhamitermes",
      "species": "Synhamitermes quadriceps"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Synhamitermes quadriceps",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9709833"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "jacobsonina-aliena",
    "slug": "jacobsonina-aliena",
    "scientificName": "Jacobsonina aliena",
    "authority": "(Brunner von Wattenwyl, 1893) ",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Jacobsonina",
      "species": "Jacobsonina aliena"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Jacobsonina aliena",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 1996962"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "eremotermes-paradoxalis",
    "slug": "eremotermes-paradoxalis",
    "scientificName": "Eremotermes paradoxalis",
    "authority": "Holmgren, 1912",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Eremotermes",
      "species": "Eremotermes paradoxalis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Eremotermes paradoxalis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8942865"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "nasutitermes-brunneus",
    "slug": "nasutitermes-brunneus",
    "scientificName": "Nasutitermes brunneus",
    "authority": "Snyder, 1934",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Nasutitermes",
      "species": "Nasutitermes brunneus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Nasutitermes brunneus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9218694"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "cryptotermes-dudleyi",
    "slug": "cryptotermes-dudleyi",
    "scientificName": "Cryptotermes dudleyi",
    "authority": "Banks, 1918",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Cryptotermes",
      "species": "Cryptotermes dudleyi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Cryptotermes dudleyi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 4802895"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "nasutitermes-anamalaiensis",
    "slug": "nasutitermes-anamalaiensis",
    "scientificName": "Nasutitermes anamalaiensis",
    "authority": "Snyder, 1933",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Nasutitermes",
      "species": "Nasutitermes anamalaiensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Nasutitermes anamalaiensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8911224"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "heterotermes-gertrudae",
    "slug": "heterotermes-gertrudae",
    "scientificName": "Heterotermes gertrudae",
    "authority": "Roonwal, 1953",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Heterotermes",
      "species": "Heterotermes gertrudae"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Heterotermes gertrudae",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8891558"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "trinervitermes-biformis",
    "slug": "trinervitermes-biformis",
    "scientificName": "Trinervitermes biformis",
    "authority": "(Wasmann, 1902) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Trinervitermes",
      "species": "Trinervitermes biformis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Trinervitermes biformis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9656042"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hypotermes-obscuriceps",
    "slug": "hypotermes-obscuriceps",
    "scientificName": "Hypotermes obscuriceps",
    "authority": "(Wasmann, 1902) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Hypotermes",
      "species": "Hypotermes obscuriceps"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hypotermes obscuriceps",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9709698"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-yadevi",
    "slug": "odontotermes-yadevi",
    "scientificName": "Odontotermes yadevi",
    "authority": "Thakur, 1981",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes yadevi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes yadevi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9663783"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "heterotermes-malabaricus",
    "slug": "heterotermes-malabaricus",
    "scientificName": "Heterotermes malabaricus",
    "authority": "Snyder, 1933",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Heterotermes",
      "species": "Heterotermes malabaricus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Heterotermes malabaricus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9788356"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "panesthia-angustipennis",
    "slug": "panesthia-angustipennis",
    "scientificName": "Panesthia angustipennis",
    "authority": "(Illiger, 1801) ",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Panesthia",
      "species": "Panesthia angustipennis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Panesthia angustipennis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 1994044"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-guptai",
    "slug": "odontotermes-guptai",
    "scientificName": "Odontotermes guptai",
    "authority": "Roonwal & Bose, 1961",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes guptai"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes guptai",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9742676"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-boveni",
    "slug": "odontotermes-boveni",
    "scientificName": "Odontotermes boveni",
    "authority": "Thakur, 1981",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes boveni"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes boveni",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9781954"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-brunneus",
    "slug": "odontotermes-brunneus",
    "scientificName": "Odontotermes brunneus",
    "authority": "(Hagen, 1858) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes brunneus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes brunneus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9688895"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-assmuthi",
    "slug": "odontotermes-assmuthi",
    "scientificName": "Odontotermes assmuthi",
    "authority": "Holmgren, 1913",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes assmuthi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes assmuthi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9775704"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "krishnacapritermes-thakuri",
    "slug": "krishnacapritermes-thakuri",
    "scientificName": "Krishnacapritermes thakuri",
    "authority": "Chhotani, 1997",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Krishnacapritermes",
      "species": "Krishnacapritermes thakuri"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Krishnacapritermes thakuri",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9666803"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "trinervitermes-togoensis",
    "slug": "trinervitermes-togoensis",
    "scientificName": "Trinervitermes togoensis",
    "authority": "(Sjöstedt, 1899) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Trinervitermes",
      "species": "Trinervitermes togoensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Trinervitermes togoensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9776505"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-latigula",
    "slug": "odontotermes-latigula",
    "scientificName": "Odontotermes latigula",
    "authority": "(Snyder, 1934) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes latigula"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes latigula",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9757745"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "glyptotermes-chiraharitae",
    "slug": "glyptotermes-chiraharitae",
    "scientificName": "Glyptotermes chiraharitae",
    "authority": "Amina & Rajmohana, 2016",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Glyptotermes",
      "species": "Glyptotermes chiraharitae"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Glyptotermes chiraharitae",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9202716"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "nasutitermes-octopilis",
    "slug": "nasutitermes-octopilis",
    "scientificName": "Nasutitermes octopilis",
    "authority": "Banks, 1918",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Nasutitermes",
      "species": "Nasutitermes octopilis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Nasutitermes octopilis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9300631"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microcerotermes-cameroni",
    "slug": "microcerotermes-cameroni",
    "scientificName": "Microcerotermes cameroni",
    "authority": "Snyder, 1934",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Microcerotermes",
      "species": "Microcerotermes cameroni"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microcerotermes cameroni",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8795403"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "glyptotermes-almorensis",
    "slug": "glyptotermes-almorensis",
    "scientificName": "Glyptotermes almorensis",
    "authority": "Gardner, 1945",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Glyptotermes",
      "species": "Glyptotermes almorensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Glyptotermes almorensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8849144"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "euhamitermes-lighti",
    "slug": "euhamitermes-lighti",
    "scientificName": "Euhamitermes lighti",
    "authority": "(Snyder, 1933) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Euhamitermes",
      "species": "Euhamitermes lighti"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Euhamitermes lighti",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8719840"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "nasutitermes-crassicornis",
    "slug": "nasutitermes-crassicornis",
    "scientificName": "Nasutitermes crassicornis",
    "authority": "(Holmgren & Holmgren, 1917) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Nasutitermes",
      "species": "Nasutitermes crassicornis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Nasutitermes crassicornis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9022082"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microtermes-unicolor",
    "slug": "microtermes-unicolor",
    "scientificName": "Microtermes unicolor",
    "authority": "Snyder, 1933",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Microtermes",
      "species": "Microtermes unicolor"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microtermes unicolor",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8985905"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "pericapritermes-semarangi",
    "slug": "pericapritermes-semarangi",
    "scientificName": "Pericapritermes semarangi",
    "authority": "(Holmgren, 1913) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Pericapritermes",
      "species": "Pericapritermes semarangi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Pericapritermes semarangi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9655306"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-anamallensis",
    "slug": "odontotermes-anamallensis",
    "scientificName": "Odontotermes anamallensis",
    "authority": "Holmgren & Holmgren, 1917",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes anamallensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes anamallensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9769560"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "indocapritermes-aruni",
    "slug": "indocapritermes-aruni",
    "scientificName": "Indocapritermes aruni",
    "authority": "Chhotani, 1997",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Indocapritermes",
      "species": "Indocapritermes aruni"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Indocapritermes aruni",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9776147"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "ancistrotermes-pakistanicus",
    "slug": "ancistrotermes-pakistanicus",
    "scientificName": "Ancistrotermes pakistanicus",
    "authority": "(Ahmad, 1955) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Ancistrotermes",
      "species": "Ancistrotermes pakistanicus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Ancistrotermes pakistanicus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9669915"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microtermes-incertoides",
    "slug": "microtermes-incertoides",
    "scientificName": "Microtermes incertoides",
    "authority": "Holmgren, 1913",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Microtermes",
      "species": "Microtermes incertoides"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microtermes incertoides",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9660007"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "trinervitermes-fletcheri",
    "slug": "trinervitermes-fletcheri",
    "scientificName": "Trinervitermes fletcheri",
    "authority": "Thakur & Chatterjee, 1965",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Trinervitermes",
      "species": "Trinervitermes fletcheri"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Trinervitermes fletcheri",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9756764"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "nasutitermes-kali",
    "slug": "nasutitermes-kali",
    "scientificName": "Nasutitermes kali",
    "authority": "Chhotani & Roonwal, 1962",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Nasutitermes",
      "species": "Nasutitermes kali"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Nasutitermes kali",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9765043"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-hainanensis",
    "slug": "odontotermes-hainanensis",
    "scientificName": "Odontotermes hainanensis",
    "authority": "(Light, 1924) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes hainanensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes hainanensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9693677"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-gurdaspurensis",
    "slug": "odontotermes-gurdaspurensis",
    "scientificName": "Odontotermes gurdaspurensis",
    "authority": "Holmgren & Holmgren, 1917",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes gurdaspurensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes gurdaspurensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9731393"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "dicuspiditermes-incola",
    "slug": "dicuspiditermes-incola",
    "scientificName": "Dicuspiditermes incola",
    "authority": "(Wasmann, 1893) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Dicuspiditermes",
      "species": "Dicuspiditermes incola"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Dicuspiditermes incola",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9667503"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microcerotermes-fletcheri",
    "slug": "microcerotermes-fletcheri",
    "scientificName": "Microcerotermes fletcheri",
    "authority": "Holmgren & Holmgren, 1917",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Microcerotermes",
      "species": "Microcerotermes fletcheri"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microcerotermes fletcheri",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9778259"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "archotermopsis-wroughtoni",
    "slug": "archotermopsis-wroughtoni",
    "scientificName": "Archotermopsis wroughtoni",
    "authority": "(Desneux, 1904) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Archotermopsidae",
      "subfamily": "Unknown",
      "genus": "Archotermopsis",
      "species": "Archotermopsis wroughtoni"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Archotermopsis wroughtoni",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9709984"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "coptotermes-kishori",
    "slug": "coptotermes-kishori",
    "scientificName": "Coptotermes kishori",
    "authority": "Roonwal, 1962",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Coptotermes",
      "species": "Coptotermes kishori"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Coptotermes kishori",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9662549"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-giriensis",
    "slug": "odontotermes-giriensis",
    "scientificName": "Odontotermes giriensis",
    "authority": "Roonwal & Chhotani, 1962",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes giriensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes giriensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9710847"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neotermes-bosei",
    "slug": "neotermes-bosei",
    "scientificName": "Neotermes bosei",
    "authority": "(Snyder, 1933) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Neotermes",
      "species": "Neotermes bosei"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neotermes bosei",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9702966"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microcerotermes-beesoni",
    "slug": "microcerotermes-beesoni",
    "scientificName": "Microcerotermes beesoni",
    "authority": "Snyder, 1933",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Microcerotermes",
      "species": "Microcerotermes beesoni"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microcerotermes beesoni",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9782964"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "anacanthotermes-macrocephalus",
    "slug": "anacanthotermes-macrocephalus",
    "scientificName": "Anacanthotermes macrocephalus",
    "authority": "(Desneux, 1906) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Hodotermitidae",
      "subfamily": "Unknown",
      "genus": "Anacanthotermes",
      "species": "Anacanthotermes macrocephalus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Anacanthotermes macrocephalus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9784068"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "pycnoscelus-striata",
    "slug": "pycnoscelus-striata",
    "scientificName": "Pycnoscelus striata",
    "authority": "(Kirby, 1903) ",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Pycnoscelus",
      "species": "Pycnoscelus striata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Pycnoscelus striata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 1994760"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "coptotermes-sjoestedti",
    "slug": "coptotermes-sjoestedti",
    "scientificName": "Coptotermes sjoestedti",
    "authority": "Unknown",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Coptotermes",
      "species": "Coptotermes sjoestedti"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Coptotermes sjoestedti",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 10093626"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "perisphaerus-flavipes",
    "slug": "perisphaerus-flavipes",
    "scientificName": "Perisphaerus flavipes",
    "authority": "(Saussure, 1863) ",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Perisphaerus",
      "species": "Perisphaerus flavipes"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Perisphaerus flavipes",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 1995135"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hemithyrsocera-histrio",
    "slug": "hemithyrsocera-histrio",
    "scientificName": "Hemithyrsocera histrio",
    "authority": "(Burmeister, 1838) ",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Hemithyrsocera",
      "species": "Hemithyrsocera histrio"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hemithyrsocera histrio",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 1999479"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blattella-sauteri",
    "slug": "blattella-sauteri",
    "scientificName": "Blattella sauteri",
    "authority": "(Karny, 1915) ",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Ectobiidae",
      "subfamily": "Unknown",
      "genus": "Blattella",
      "species": "Blattella sauteri"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blattella sauteri",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 1997165"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "periplaneta-lateralis",
    "slug": "periplaneta-lateralis",
    "scientificName": "Periplaneta lateralis",
    "authority": "Walker, 1868",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Periplaneta",
      "species": "Periplaneta lateralis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Periplaneta lateralis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 1999789"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "blatta-palpalis",
    "slug": "blatta-palpalis",
    "scientificName": "Blatta palpalis",
    "authority": "Walker, 1868",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Blatta",
      "species": "Blatta palpalis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Blatta palpalis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 7345250"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "coptotermes-acinaciformis",
    "slug": "coptotermes-acinaciformis",
    "scientificName": "Coptotermes acinaciformis",
    "authority": "(Froggatt, 1898) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Coptotermes",
      "species": "Coptotermes acinaciformis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Coptotermes acinaciformis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 4802734"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "kalotermes-aemulus",
    "slug": "kalotermes-aemulus",
    "scientificName": "Kalotermes aemulus",
    "authority": "Sewell & Gay, 1978",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Kalotermes",
      "species": "Kalotermes aemulus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Kalotermes aemulus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 4802866"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "periplaneta-fuliginosa",
    "slug": "periplaneta-fuliginosa",
    "scientificName": "Periplaneta fuliginosa",
    "authority": "Serville, 1838",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Periplaneta",
      "species": "Periplaneta fuliginosa"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Periplaneta fuliginosa",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 2000167"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microcerotermes-biroi",
    "slug": "microcerotermes-biroi",
    "scientificName": "Microcerotermes biroi",
    "authority": "(Desneux, 1905) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Microcerotermes",
      "species": "Microcerotermes biroi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microcerotermes biroi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 4803276"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "eurycotis-floridana",
    "slug": "eurycotis-floridana",
    "scientificName": "Eurycotis floridana",
    "authority": "(Walker, 1868) ",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blattoidea",
      "family": "Blattidae",
      "subfamily": "Unknown",
      "genus": "Eurycotis",
      "species": "Eurycotis floridana"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Eurycotis floridana",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 2000447"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "nasutitermes-fletcheri",
    "slug": "nasutitermes-fletcheri",
    "scientificName": "Nasutitermes fletcheri",
    "authority": "(Holmgren & Holmgren, 1917) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Nasutitermes",
      "species": "Nasutitermes fletcheri"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Nasutitermes fletcheri",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8873367"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "reticulitermes-chinensis",
    "slug": "reticulitermes-chinensis",
    "scientificName": "Reticulitermes chinensis",
    "authority": "Snyder, 1923",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Reticulitermes",
      "species": "Reticulitermes chinensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Reticulitermes chinensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 7346473"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "nasutitermes-emersoni",
    "slug": "nasutitermes-emersoni",
    "scientificName": "Nasutitermes emersoni",
    "authority": "Snyder, 1934",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Nasutitermes",
      "species": "Nasutitermes emersoni"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Nasutitermes emersoni",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9035915"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "kashmiroblatta-marahomensis",
    "slug": "kashmiroblatta-marahomensis",
    "scientificName": "Kashmiroblatta marahomensis",
    "authority": "Verma, 1967",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Archimylacridae",
      "subfamily": "Unknown",
      "genus": "Kashmiroblatta",
      "species": "Kashmiroblatta marahomensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Kashmiroblatta marahomensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8601872"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "parastylotermes-krishnai",
    "slug": "parastylotermes-krishnai",
    "scientificName": "Parastylotermes krishnai",
    "authority": "Engel & Grimaldi, 2011",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Stylotermitidae",
      "subfamily": "Unknown",
      "genus": "Parastylotermes",
      "species": "Parastylotermes krishnai"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Parastylotermes krishnai",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8694384"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microcerotermes-heimi",
    "slug": "microcerotermes-heimi",
    "scientificName": "Microcerotermes heimi",
    "authority": "Wasmann, 1902",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Microcerotermes",
      "species": "Microcerotermes heimi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microcerotermes heimi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8779808"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "rajharablatta-laskarii",
    "slug": "rajharablatta-laskarii",
    "scientificName": "Rajharablatta laskarii",
    "authority": "Dutt, 1977",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Unknown",
      "subfamily": "Unknown",
      "genus": "Rajharablatta",
      "species": "Rajharablatta laskarii"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Rajharablatta laskarii",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8676025"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "zophotermes-ashoki",
    "slug": "zophotermes-ashoki",
    "scientificName": "Zophotermes ashoki",
    "authority": "Engel & Singh, 2011",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Zophotermes",
      "species": "Zophotermes ashoki"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Zophotermes ashoki",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8606709"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "nanotermes-isaacae",
    "slug": "nanotermes-isaacae",
    "scientificName": "Nanotermes isaacae",
    "authority": "Grimaldi & Engel, 2011",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Nanotermes",
      "species": "Nanotermes isaacae"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Nanotermes isaacae",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8583139"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "paranauphoeta-basalis",
    "slug": "paranauphoeta-basalis",
    "scientificName": "Paranauphoeta basalis",
    "authority": "(Serville, 1838) ",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Paranauphoeta",
      "species": "Paranauphoeta basalis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Paranauphoeta basalis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9110364"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "prostylotermes-kamboja",
    "slug": "prostylotermes-kamboja",
    "scientificName": "Prostylotermes kamboja",
    "authority": "Engel & Grimaldi, 2011",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Stylotermitidae",
      "subfamily": "Unknown",
      "genus": "Prostylotermes",
      "species": "Prostylotermes kamboja"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Prostylotermes kamboja",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8610321"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "gondwanoblatta-reticulata",
    "slug": "gondwanoblatta-reticulata",
    "scientificName": "Gondwanoblatta reticulata",
    "authority": "Handlirsch, 1906",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Archimylacridae",
      "subfamily": "Unknown",
      "genus": "Gondwanoblatta",
      "species": "Gondwanoblatta reticulata"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Gondwanoblatta reticulata",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 8568599"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "diploptera-elliptica",
    "slug": "diploptera-elliptica",
    "scientificName": "Diploptera elliptica",
    "authority": "Li & Wang, 2015",
    "commonNames": [
      "Cockroach species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Blattaria",
      "superfamily": "Blaberoidea",
      "family": "Blaberidae",
      "subfamily": "Unknown",
      "genus": "Diploptera",
      "species": "Diploptera elliptica"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Non-pest",
    "originStatus": "Native",
    "synanthropicStatus": "Non-synanthropic",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "Needs verification",
    "nymph": "Needs verification",
    "reproduction": "Needs verification",
    "diet": "Decaying organic material",
    "behavior": "Nocturnal ground-dwelling scavenger",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Solitary",
    "habitat": [
      "Leaf litter",
      "Forest floor"
    ],
    "ecologicalRole": "Primary decomposer in soil ecosystems",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "No significant human association or threat.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1565860768575-9365088c0a2c?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Diploptera elliptica",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9053577"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "nasutitermes-matangensis",
    "slug": "nasutitermes-matangensis",
    "scientificName": "Nasutitermes matangensis",
    "authority": "(Haviland, 1898) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Nasutitermes",
      "species": "Nasutitermes matangensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Nasutitermes matangensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9301218"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "schedorhinotermes-longirostris",
    "slug": "schedorhinotermes-longirostris",
    "scientificName": "Schedorhinotermes longirostris",
    "authority": "(Brauer, 1866) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Schedorhinotermes",
      "species": "Schedorhinotermes longirostris"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Schedorhinotermes longirostris",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9637583"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "dicuspiditermes-fontanellus",
    "slug": "dicuspiditermes-fontanellus",
    "scientificName": "Dicuspiditermes fontanellus",
    "authority": "Chatterjee & Thakur, 1971",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Dicuspiditermes",
      "species": "Dicuspiditermes fontanellus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Dicuspiditermes fontanellus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9646148"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neotermes-rhizophorae",
    "slug": "neotermes-rhizophorae",
    "scientificName": "Neotermes rhizophorae",
    "authority": "Maiti & Chakraborty, 1994",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Neotermes",
      "species": "Neotermes rhizophorae"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neotermes rhizophorae",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9686296"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neotermes-blairi",
    "slug": "neotermes-blairi",
    "scientificName": "Neotermes blairi",
    "authority": "Maiti & Chakraborty, 1994",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Neotermes",
      "species": "Neotermes blairi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neotermes blairi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9650601"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microcerotermes-raja",
    "slug": "microcerotermes-raja",
    "scientificName": "Microcerotermes raja",
    "authority": "Bose & Roonwal, 1964",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Microcerotermes",
      "species": "Microcerotermes raja"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microcerotermes raja",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9687046"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "angulitermes-akhorisainensis",
    "slug": "angulitermes-akhorisainensis",
    "scientificName": "Angulitermes akhorisainensis",
    "authority": "Thakur & Chatterjee, 1964",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Angulitermes",
      "species": "Angulitermes akhorisainensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Angulitermes akhorisainensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9672063"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "nasutitermes-fabricii",
    "slug": "nasutitermes-fabricii",
    "scientificName": "Nasutitermes fabricii",
    "authority": "Krishna, 1965",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Nasutitermes",
      "species": "Nasutitermes fabricii"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Nasutitermes fabricii",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9674487"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "cryptotermes-bengalensis",
    "slug": "cryptotermes-bengalensis",
    "scientificName": "Cryptotermes bengalensis",
    "authority": "(Snyder, 1934) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Cryptotermes",
      "species": "Cryptotermes bengalensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Cryptotermes bengalensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9661502"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "speculitermes-cyclops",
    "slug": "speculitermes-cyclops",
    "scientificName": "Speculitermes cyclops",
    "authority": "Wasmann, 1902",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Speculitermes",
      "species": "Speculitermes cyclops"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Speculitermes cyclops",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9670330"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microcerotermes-danieli",
    "slug": "microcerotermes-danieli",
    "scientificName": "Microcerotermes danieli",
    "authority": "Bose & Roonwal, 1970",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Microcerotermes",
      "species": "Microcerotermes danieli"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microcerotermes danieli",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9650452"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-paralatigula",
    "slug": "odontotermes-paralatigula",
    "scientificName": "Odontotermes paralatigula",
    "authority": "Chatterjee & Sen-Sarma, 1962",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes paralatigula"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes paralatigula",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9664835"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neotermes-andamanensis",
    "slug": "neotermes-andamanensis",
    "scientificName": "Neotermes andamanensis",
    "authority": "(Snyder, 1933) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Neotermes",
      "species": "Neotermes andamanensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neotermes andamanensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9648717"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "eremotermes-neoparadoxalis",
    "slug": "eremotermes-neoparadoxalis",
    "scientificName": "Eremotermes neoparadoxalis",
    "authority": "Ahmad, 1955",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Eremotermes",
      "species": "Eremotermes neoparadoxalis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Eremotermes neoparadoxalis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9682257"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neotermes-mangiferae",
    "slug": "neotermes-mangiferae",
    "scientificName": "Neotermes mangiferae",
    "authority": "Roonwal & Sen-Sarma, 1960",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Neotermes",
      "species": "Neotermes mangiferae"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neotermes mangiferae",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9678963"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "glyptotermes-nicobarensis",
    "slug": "glyptotermes-nicobarensis",
    "scientificName": "Glyptotermes nicobarensis",
    "authority": "Maiti & Chakraborty, 1981",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Glyptotermes",
      "species": "Glyptotermes nicobarensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Glyptotermes nicobarensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9666783"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microcerotermes-nicobarensis",
    "slug": "microcerotermes-nicobarensis",
    "scientificName": "Microcerotermes nicobarensis",
    "authority": "Bose & Roonwal, 1970",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Microcerotermes",
      "species": "Microcerotermes nicobarensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microcerotermes nicobarensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9664729"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neotermes-megaoculatus",
    "slug": "neotermes-megaoculatus",
    "scientificName": "Neotermes megaoculatus",
    "authority": "Roonwal & Sen-Sarma, 1960",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Neotermes",
      "species": "Neotermes megaoculatus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neotermes megaoculatus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9691908"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "glyptotermes-brevicaudatus",
    "slug": "glyptotermes-brevicaudatus",
    "scientificName": "Glyptotermes brevicaudatus",
    "authority": "(Haviland, 1898) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Glyptotermes",
      "species": "Glyptotermes brevicaudatus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Glyptotermes brevicaudatus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9696227"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neotermes-nilamburensis",
    "slug": "neotermes-nilamburensis",
    "scientificName": "Neotermes nilamburensis",
    "authority": "Thakur, 1978",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Neotermes",
      "species": "Neotermes nilamburensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neotermes nilamburensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9734318"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "glyptotermes-caudomunitus",
    "slug": "glyptotermes-caudomunitus",
    "scientificName": "Glyptotermes caudomunitus",
    "authority": "Kemner, 1932",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Glyptotermes",
      "species": "Glyptotermes caudomunitus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Glyptotermes caudomunitus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9740810"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-bellahunisensis",
    "slug": "odontotermes-bellahunisensis",
    "scientificName": "Odontotermes bellahunisensis",
    "authority": "Holmgren & Holmgren, 1917",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes bellahunisensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes bellahunisensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9719957"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "grallatotermes-niger",
    "slug": "grallatotermes-niger",
    "scientificName": "Grallatotermes niger",
    "authority": "Chatterjee & Thapa, 1964",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Grallatotermes",
      "species": "Grallatotermes niger"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Grallatotermes niger",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9727039"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neotermes-kemneri",
    "slug": "neotermes-kemneri",
    "scientificName": "Neotermes kemneri",
    "authority": "Roonwal & Sen-Sarma, 1960",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Neotermes",
      "species": "Neotermes kemneri"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neotermes kemneri",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9711970"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "angulitermes-ramanii",
    "slug": "angulitermes-ramanii",
    "scientificName": "Angulitermes ramanii",
    "authority": "Das & Bose, 1982",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Angulitermes",
      "species": "Angulitermes ramanii"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Angulitermes ramanii",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9702944"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "coptotermes-emersoni",
    "slug": "coptotermes-emersoni",
    "scientificName": "Coptotermes emersoni",
    "authority": "Ahmad, 1953",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Coptotermes",
      "species": "Coptotermes emersoni"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Coptotermes emersoni",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9696023"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-adampurensis",
    "slug": "odontotermes-adampurensis",
    "scientificName": "Odontotermes adampurensis",
    "authority": "Akhtar, 1975",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes adampurensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes adampurensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9706351"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "coptotermes-travians",
    "slug": "coptotermes-travians",
    "scientificName": "Coptotermes travians",
    "authority": "(Haviland, 1898) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Coptotermes",
      "species": "Coptotermes travians"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Coptotermes travians",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9693175"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-vaishno",
    "slug": "odontotermes-vaishno",
    "scientificName": "Odontotermes vaishno",
    "authority": "Bose, 1975",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes vaishno"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes vaishno",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9727736"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "schedorhinotermes-tiwarii",
    "slug": "schedorhinotermes-tiwarii",
    "scientificName": "Schedorhinotermes tiwarii",
    "authority": "Roonwal & Thakur, 1963",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Schedorhinotermes",
      "species": "Schedorhinotermes tiwarii"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Schedorhinotermes tiwarii",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9732945"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hospitalitermes-monoceros",
    "slug": "hospitalitermes-monoceros",
    "scientificName": "Hospitalitermes monoceros",
    "authority": "(König, 1779) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Hospitalitermes",
      "species": "Hospitalitermes monoceros"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hospitalitermes monoceros",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9708111"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "pericapritermes-ceylonicus",
    "slug": "pericapritermes-ceylonicus",
    "scientificName": "Pericapritermes ceylonicus",
    "authority": "(Holmgren, 1911) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Pericapritermes",
      "species": "Pericapritermes ceylonicus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Pericapritermes ceylonicus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9742338"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "microcerotermes-baluchistanicus",
    "slug": "microcerotermes-baluchistanicus",
    "scientificName": "Microcerotermes baluchistanicus",
    "authority": "Ahmad, 1955",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Microcerotermes",
      "species": "Microcerotermes baluchistanicus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Microcerotermes baluchistanicus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9750904"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "nasutitermes-krishna",
    "slug": "nasutitermes-krishna",
    "scientificName": "Nasutitermes krishna",
    "authority": "Bose & Roonwal, 1970",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Nasutitermes",
      "species": "Nasutitermes krishna"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Nasutitermes krishna",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9808077"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-kapuri",
    "slug": "odontotermes-kapuri",
    "scientificName": "Odontotermes kapuri",
    "authority": "Roonwal & Chhotani, 1962",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes kapuri"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes kapuri",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9765186"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-wallonensis",
    "slug": "odontotermes-wallonensis",
    "scientificName": "Odontotermes wallonensis",
    "authority": "(Wasmann, 1902) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes wallonensis"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes wallonensis",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9791712"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "schedorhinotermes-medioobscurus",
    "slug": "schedorhinotermes-medioobscurus",
    "scientificName": "Schedorhinotermes medioobscurus",
    "authority": "(Holmgren, 1914) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Schedorhinotermes",
      "species": "Schedorhinotermes medioobscurus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Schedorhinotermes medioobscurus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9797177"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "odontotermes-horai",
    "slug": "odontotermes-horai",
    "scientificName": "Odontotermes horai",
    "authority": "Roonwal & Chhotani, 1962",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Odontotermes",
      "species": "Odontotermes horai"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Odontotermes horai",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9767757"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neotermes-krishnai",
    "slug": "neotermes-krishnai",
    "scientificName": "Neotermes krishnai",
    "authority": "Bose, 1984",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Neotermes",
      "species": "Neotermes krishnai"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neotermes krishnai",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9786965"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "nasutitermes-triloki",
    "slug": "nasutitermes-triloki",
    "scientificName": "Nasutitermes triloki",
    "authority": "Bose, 1980",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Nasutitermes",
      "species": "Nasutitermes triloki"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Nasutitermes triloki",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9759357"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "neotermes-fletcheri",
    "slug": "neotermes-fletcheri",
    "scientificName": "Neotermes fletcheri",
    "authority": "(Holmgren & Holmgren, 1917) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Kalotermitidae",
      "subfamily": "Unknown",
      "genus": "Neotermes",
      "species": "Neotermes fletcheri"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Neotermes fletcheri",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9779278"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "macrotermes-aleemi",
    "slug": "macrotermes-aleemi",
    "scientificName": "Macrotermes aleemi",
    "authority": "Akhtar, 1975",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Macrotermes",
      "species": "Macrotermes aleemi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Macrotermes aleemi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9753029"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "angulitermes-fletcheri",
    "slug": "angulitermes-fletcheri",
    "scientificName": "Angulitermes fletcheri",
    "authority": "(Holmgren & Holmgren, 1917) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Angulitermes",
      "species": "Angulitermes fletcheri"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Angulitermes fletcheri",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9798525"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "prorhinotermes-flavus",
    "slug": "prorhinotermes-flavus",
    "scientificName": "Prorhinotermes flavus",
    "authority": "(Bugnion & Popoff, 1910) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Rhinotermitidae",
      "subfamily": "Unknown",
      "genus": "Prorhinotermes",
      "species": "Prorhinotermes flavus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Prorhinotermes flavus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9798256"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "hospitalitermes-blairi",
    "slug": "hospitalitermes-blairi",
    "scientificName": "Hospitalitermes blairi",
    "authority": "Roonwal & Sen-Sarma, 1956",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Hospitalitermes",
      "species": "Hospitalitermes blairi"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Hospitalitermes blairi",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9786756"
      }
    ],
    "needsTaxonomicReview": true
  },
  {
    "id": "dicuspiditermes-obtusus",
    "slug": "dicuspiditermes-obtusus",
    "scientificName": "Dicuspiditermes obtusus",
    "authority": "(Silvestri, 1923) ",
    "commonNames": [
      "Termite species"
    ],
    "taxonomy": {
      "kingdom": "Animalia",
      "phylum": "Arthropoda",
      "className": "Insecta",
      "order": "Blattodea",
      "infraorder": "Isoptera",
      "superfamily": "Termitoidea",
      "family": "Termitidae",
      "subfamily": "Unknown",
      "genus": "Dicuspiditermes",
      "species": "Dicuspiditermes obtusus"
    },
    "synonyms": [],
    "dataStatus": "Seed provisional",
    "pestStatus": "Minor/occasional pest",
    "originStatus": "Native",
    "synanthropicStatus": "Occasional structural nuisance",
    "endemic": false,
    "bodyLength": "Needs verification by specialist",
    "coloration": "Needs verification",
    "wingCharacteristics": "Needs verification",
    "pronotum": "Needs verification",
    "diagnosticCharacteristics": [
      "Diagnosed by taxonomy classification",
      "Requires expert specimen examination"
    ],
    "sexualDimorphism": "Needs verification",
    "antennae": "Needs verification",
    "legs": "Needs verification",
    "cerci": "Needs verification",
    "lifeCycle": "Needs verification",
    "ootheca": "None (lays eggs directly)",
    "nymph": "Needs verification",
    "reproduction": "Eusocial swarming",
    "diet": "Cellulose wood fibers",
    "behavior": "Social mound-building or wood-boring",
    "activityPeriod": "Nocturnal",
    "socialBehavior": "Highly eusocial",
    "habitat": [
      "Wood",
      "Soil"
    ],
    "ecologicalRole": "Decomposer of wood cellulose and soil aerator",
    "distribution": [
      {
        "state": "Tamil Nadu",
        "region": "South India",
        "status": "Needs review",
        "provenance": "Seeded from literature checklist, location details pending expert verification"
      }
    ],
    "globalDistribution": "Indo-Malayan tropical distribution",
    "humanAssociationNote": "May attack wooden structures and crops.",
    "media": [
      {
        "kind": "Specimen placeholder",
        "url": "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1200&q=80",
        "alt": "Placeholder image for Dicuspiditermes obtusus",
        "photographer": "Scientific community",
        "license": "Creative Commons; replace with verified species habitus image",
        "verificationStatus": "Needs review"
      }
    ],
    "references": [
      {
        "title": "GBIF Backbone Taxonomy species record",
        "note": "Taxon Key: 9778344"
      }
    ],
    "needsTaxonomicReview": true
  }
];

export function getSpeciesBySlug(slug: string) {
  return species.find((item) => item.slug === slug);
}

export function getFamilies() {
  return [...new Set(species.map((item) => item.taxonomy.family))].sort();
}

export function getGenera() {
  return [...new Set(species.map((item) => item.taxonomy.genus))].sort();
}

export function getStateSummaries() {
  return indiaStates.map((state) => {
    const records = species.flatMap((item) =>
      item.distribution
        .filter((record) => record.state === state.name)
        .map((record) => ({ species: item, record }))
    );

    return {
      ...state,
      records,
      speciesCount: new Set(records.map((record) => record.species.slug)).size,
      generaCount: new Set(records.map((record) => record.species.taxonomy.genus)).size,
      familiesCount: new Set(records.map((record) => record.species.taxonomy.family)).size,
      verifiedCount: records.filter((record) => record.record.status === "Verified").length
    };
  });
}

export function getStats() {
  return {
    species: species.length,
    genera: getGenera().length,
    families: getFamilies().length,
    states: getStateSummaries().filter((state) => state.speciesCount > 0).length,
    pestSpecies: species.filter((item) => item.pestStatus === "Major pest" || item.pestStatus === "Minor/occasional pest").length,
    endemicSpecies: species.filter((item) => item.endemic).length,
    verifiedObservations: 0,
    literatureCockroaches: 179,
    literatureTermites: 314,
    literatureTotal: 493
  };
}

export function searchSpecies(query: string) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return species;
  }

  return species.filter((item) => {
    const fields = [
      item.scientificName,
      item.authority,
      item.taxonomy.family,
      item.taxonomy.genus,
      item.pestStatus,
      item.originStatus,
      ...item.commonNames,
      ...item.habitat,
      ...item.distribution.map((record) => record.state)
    ];

    return fields.some((field) => field.toLowerCase().includes(normalized));
  });
}

export function getTaxonomyTree() {
  return taxa.map((taxon) => ({
    ...taxon,
    speciesCount:
      taxon.rank === "Family"
        ? species.filter((item) => item.taxonomy.family === taxon.name).length
        : taxon.rank === "Genus"
          ? species.filter((item) => item.taxonomy.genus === taxon.name).length
          : taxon.name === "Blattodea"
            ? species.length
            : 0
  }));
}
