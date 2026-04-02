// productFieldMappings.js
// Field mappings for different insurance products

// mapping of product names to their respective keys
const productLabelToKey = {
    'Public Liability': 'publicLiability',
    'Contents': 'contents',
    'Glass': 'glass',
    'Business Interruption': 'businessInterruption',
    'Machinery breakdown': 'machineryBreakdown'
};

// mapping of product keys to their respective labels
const productFieldMappings = {
    publicLiability: {
        selectFields: {
            "What level of Public Liability cover do you require?": "publicLiabilityCover"
        },
        yesNoFields: {
            "Does Your Business engage or intend to engage": "contractors",
            "Does the business directly import raw materials": "rawMaterials"
        }
    },

    contents: {
        selectFields: {
            "Replacement Value - Contents": "replacementValueContents",
            "Replacement Value - Stock in Trade": "replacementValueStockInTrade",
            "In approximately what year was the building constructed?": "constructionYear",
            "What material are the Floors constructed from?": "floors",
            "What material are the External Walls constructed from?": "walls",
            "What are the total number of litres of oil used for deep frying?": "oilUsed"
        },
        yesNoFields: {
            "Is the premises partially or fully unoccupied excluding where a lease has been signed to move in within 30 days?": "unoccupied",
            "Does the building have sprinklers installed?": "sprinklers",
            "Is EPS or any other form of insulated sandwich panel present within the building?": "ePS",
            "Are the premises 100% covered by Sprinklers?": "sprinklers",
            "Are the Premises connected to town water and in the area of a permanently manned Fire Station?": "townWater",
            "Are there fire extinguishers serviced every 6 months and fire blankets?": "fireExtinguishersServiced",
            "Do the Premises comply with Fire and Council regulations?": "complyWithCouncil",
            "Are there any deep fryers (including bench-top and free-standing deep fryers)?": "deepFryers",
            "Where used, does the insured ensure that deep fryers:": "temperatureCutOut",
            "Is there any cooking using high flame commercial wok burners?": "wokBurner"
        }
    },

    glass: {
        selectFields: {
            "illuminatedSigns": "largestGlassPane"
        },
        yesNoFields: {
            "Do you have any illuminated signs?": "illuminatedSigns",
            "Are the premises fully enclosed in a shopping mall/complex?": "fullyEnclosedInshoppingMall"
        }
    },

    businessInterruption: {
        selectFields: {
            "Annual Gross Income/Revenue": "annualBusinessIncome",
            "Indemnity Period (months)": "indemnityPeriod"
        }
    },

    machineryBreakdown: {
        selectFields: {
            "Select the blanket cover sum insured": "blanketCoverSi"
        },
        yesNoFields: {
            "Do you want to include deterioration of stock?": "stockDeterioration"
        },
        inputFileds: {
            "To insure items please select either Blanket Cover or Specified Items.": "machineryBreakdown",
            "Blanket Cover Sum Insured (Maximum Amount per Item)": "blanketCoverSI",
            "Number of Items": "items",
            "Do you require Deterioration of Stock?": "stockDeterioration"
        }
    },

    interestedParty: {
        yesNoFields: {
            "Do you require any interested parties to be noted on your Business Pack or Public Liability policy?": "interestedParties"
        }
    },

    generalInformation: {
        yesNoFields: {
            "Is your business based and registered in Australia": "businessInAus",
            "In the last 10 years, has your business or you or any partner or director:": "claims",
            "As at today's date does the insured have Public Liability or Business Insurance currently in force that has been paid for?": "currentInsurance",
            "Is the insured eligible for the NSW Small Business Stamp Duty Exemption": "stampDutyExemption",
            "xxxx": "officeEnvironment"
        }
    }
};

module.exports = {
    productFieldMappings,
    productLabelToKey
}
