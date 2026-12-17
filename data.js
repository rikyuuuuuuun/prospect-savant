window.PROSPECT_SAVANT_DATA = Object.freeze({
  "snapshotId": "savant-2026-12-18-0730-trial-ytd-v1",
  "scoreVersion": "v7-operational-member-denominator",
  "asOf": "2026-12-18",
  "asOfLabel": "2026年12月18日",
  "admissions": {
    "asOf": "2026-12-18",
    "definition": "member-master-admission-date-annual-v1",
    "fiscalYear": "2026",
    "futureAdmissionCount": 0,
    "reEnrollmentPolicy": "including-reenrollment",
    "teams": {
      "A": {
        "cumulative": 141
      },
      "B": {
        "cumulative": 115
      },
      "C": {
        "cumulative": 88
      },
      "D": {
        "cumulative": 87
      }
    }
  },
  "periodLabel": "2026年度累計",
  "headline": {
    "members": 1094,
    "monthlyDelta": -18,
    "admissionRate": 75.1,
    "admissionPreviousRate": 70.4,
    "admissionYoYDelta": 4.7,
    "latestEventParticipants": 224
  },
  "comparison": {
    "scoreVersion": "v7-operational-member-denominator",
    "previousAsOf": "2026-12-17",
    "previousAsOfLabel": "2026年12月17日",
    "headline": {
      "members": 1094,
      "monthlyDelta": -18,
      "admissionRate": 75.1,
      "admissionPreviousRate": 70.4,
      "admissionYoYDelta": 4.7,
      "latestEventParticipants": 224
    },
    "teams": [
      {
        "id": "A",
        "rank": 1,
        "members": 345,
        "overall": 76,
        "metrics": {
          "retention": 75,
          "admission": 88,
          "event": 76,
          "growth": 88,
          "family": 48
        },
        "metricEvidence": {
          "version": "metric-evidence-v1",
          "asOf": "2026-12-17",
          "retention": {
            "periods": [
              {
                "key": "m3",
                "label": "3か月",
                "months": 3,
                "weight": 1,
                "sample": 650,
                "retained": 640,
                "exited": 10,
                "rate": 98.5,
                "relativeScore": 62.5,
                "scored": true
              },
              {
                "key": "m6",
                "label": "6か月",
                "months": 6,
                "weight": 2,
                "sample": 609,
                "retained": 578,
                "exited": 31,
                "rate": 94.9,
                "relativeScore": 87.5,
                "scored": true
              },
              {
                "key": "m12",
                "label": "12か月",
                "months": 12,
                "weight": 3,
                "sample": 522,
                "retained": 432,
                "exited": 90,
                "rate": 82.8,
                "relativeScore": 87.5,
                "scored": true
              },
              {
                "key": "y2",
                "label": "2年",
                "months": 24,
                "weight": 4,
                "sample": 434,
                "retained": 254,
                "exited": 180,
                "rate": 58.5,
                "relativeScore": 62.5,
                "scored": true
              },
              {
                "key": "y3",
                "label": "3年",
                "months": 36,
                "weight": 5,
                "sample": 289,
                "retained": 120,
                "exited": 169,
                "rate": 41.5,
                "relativeScore": 75,
                "scored": true
              },
              {
                "key": "y4",
                "label": "4年",
                "months": 48,
                "weight": 6,
                "sample": 178,
                "retained": 56,
                "exited": 122,
                "rate": 31.5,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y5",
                "label": "5年",
                "months": 60,
                "weight": 7,
                "sample": 56,
                "retained": 10,
                "exited": 46,
                "rate": 17.9,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y6",
                "label": "6年",
                "months": 72,
                "weight": 8,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              }
            ],
            "weightedIndex": 75
          },
          "admission": {
            "trials": 150,
            "admissions": 132,
            "rate": 88,
            "previousRate": 83.3,
            "yoyDelta": 4.7,
            "relativeScore": 87.5
          },
          "event": {
            "averageRate": 21.4,
            "participationScore": 67.2,
            "repeatRate": 45.6,
            "repeatScore": 97.3,
            "score": 76,
            "participationWeight": 70,
            "repeatWeight": 30
          },
          "growth": {
            "top10": 69,
            "top10to20": 48,
            "top20to30": 46,
            "relativeScore": 87.5,
            "top30Children": 86,
            "weightedPoints": 349,
            "status": "算出済",
            "competitionCount": 2,
            "competitionRows": 1068
          },
          "family": {
            "definition": "referral-volume-rate-v2",
            "fiscalYear": "2026",
            "asOf": "2026-12-17",
            "trialPoints": 12,
            "siblingPoints": 10,
            "points": 22,
            "calculatedScore": 47.5,
            "members": 345,
            "rate": 6.3768115942028984,
            "pointScore": 62.5,
            "rateScore": 12.5,
            "weights": {
              "points": 70,
              "rate": 30
            },
            "status": "算出可能",
            "denominatorBasis": "operational-members-at-asof"
          }
        }
      },
      {
        "id": "B",
        "rank": 2,
        "members": 315,
        "overall": 56,
        "metrics": {
          "retention": 45,
          "admission": 63,
          "event": 78,
          "growth": 63,
          "family": 38
        },
        "metricEvidence": {
          "version": "metric-evidence-v1",
          "asOf": "2026-12-17",
          "retention": {
            "periods": [
              {
                "key": "m3",
                "label": "3か月",
                "months": 3,
                "weight": 1,
                "sample": 526,
                "retained": 519,
                "exited": 7,
                "rate": 98.7,
                "relativeScore": 87.5,
                "scored": true
              },
              {
                "key": "m6",
                "label": "6か月",
                "months": 6,
                "weight": 2,
                "sample": 499,
                "retained": 469,
                "exited": 30,
                "rate": 94,
                "relativeScore": 62.5,
                "scored": true
              },
              {
                "key": "m12",
                "label": "12か月",
                "months": 12,
                "weight": 3,
                "sample": 422,
                "retained": 335,
                "exited": 87,
                "rate": 79.4,
                "relativeScore": 62.5,
                "scored": true
              },
              {
                "key": "y2",
                "label": "2年",
                "months": 24,
                "weight": 4,
                "sample": 326,
                "retained": 189,
                "exited": 137,
                "rate": 58,
                "relativeScore": 37.5,
                "scored": true
              },
              {
                "key": "y3",
                "label": "3年",
                "months": 36,
                "weight": 5,
                "sample": 206,
                "retained": 70,
                "exited": 136,
                "rate": 34,
                "relativeScore": 25,
                "scored": true
              },
              {
                "key": "y4",
                "label": "4年",
                "months": 48,
                "weight": 6,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y5",
                "label": "5年",
                "months": 60,
                "weight": 7,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y6",
                "label": "6年",
                "months": 72,
                "weight": 8,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              }
            ],
            "weightedIndex": 45
          },
          "admission": {
            "trials": 149,
            "admissions": 113,
            "rate": 75.8,
            "previousRate": 83.5,
            "yoyDelta": -7.7,
            "relativeScore": 62.5
          },
          "event": {
            "averageRate": 21.8,
            "participationScore": 68.3,
            "repeatRate": 46.9,
            "repeatScore": 100,
            "score": 78,
            "participationWeight": 70,
            "repeatWeight": 30
          },
          "growth": {
            "top10": 31,
            "top10to20": 37,
            "top20to30": 39,
            "relativeScore": 62.5,
            "top30Children": 65,
            "weightedPoints": 206,
            "status": "算出済",
            "competitionCount": 2,
            "competitionRows": 1068
          },
          "family": {
            "definition": "referral-volume-rate-v2",
            "fiscalYear": "2026",
            "asOf": "2026-12-17",
            "trialPoints": 8,
            "siblingPoints": 13,
            "points": 21,
            "calculatedScore": 37.5,
            "members": 315,
            "rate": 6.666666666666667,
            "pointScore": 37.5,
            "rateScore": 37.5,
            "weights": {
              "points": 70,
              "rate": 30
            },
            "status": "算出可能",
            "denominatorBasis": "operational-members-at-asof"
          }
        }
      },
      {
        "id": "C",
        "rank": 4,
        "members": 223,
        "overall": 26,
        "metrics": {
          "retention": 15,
          "admission": 13,
          "event": 52,
          "growth": 38,
          "family": 28
        },
        "metricEvidence": {
          "version": "metric-evidence-v1",
          "asOf": "2026-12-17",
          "retention": {
            "periods": [
              {
                "key": "m3",
                "label": "3か月",
                "months": 3,
                "weight": 1,
                "sample": 382,
                "retained": 371,
                "exited": 11,
                "rate": 97.1,
                "relativeScore": 37.5,
                "scored": true
              },
              {
                "key": "m6",
                "label": "6か月",
                "months": 6,
                "weight": 2,
                "sample": 368,
                "retained": 331,
                "exited": 37,
                "rate": 89.9,
                "relativeScore": 12.5,
                "scored": true
              },
              {
                "key": "m12",
                "label": "12か月",
                "months": 12,
                "weight": 3,
                "sample": 305,
                "retained": 220,
                "exited": 85,
                "rate": 72.1,
                "relativeScore": 12.5,
                "scored": true
              },
              {
                "key": "y2",
                "label": "2年",
                "months": 24,
                "weight": 4,
                "sample": 206,
                "retained": 93,
                "exited": 113,
                "rate": 45.1,
                "relativeScore": 12.5,
                "scored": true
              },
              {
                "key": "y3",
                "label": "3年",
                "months": 36,
                "weight": 5,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y4",
                "label": "4年",
                "months": 48,
                "weight": 6,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y5",
                "label": "5年",
                "months": 60,
                "weight": 7,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y6",
                "label": "6年",
                "months": 72,
                "weight": 8,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              }
            ],
            "weightedIndex": 15
          },
          "admission": {
            "trials": 117,
            "admissions": 77,
            "rate": 65.8,
            "previousRate": 65.9,
            "yoyDelta": -0.1,
            "relativeScore": 12.5
          },
          "event": {
            "averageRate": 12.4,
            "participationScore": 38.8,
            "repeatRate": 38.4,
            "repeatScore": 81.9,
            "score": 52,
            "participationWeight": 70,
            "repeatWeight": 30
          },
          "growth": {
            "top10": 12,
            "top10to20": 14,
            "top20to30": 20,
            "relativeScore": 37.5,
            "top30Children": 32,
            "weightedPoints": 84,
            "status": "算出済",
            "competitionCount": 2,
            "competitionRows": 1068
          },
          "family": {
            "definition": "referral-volume-rate-v2",
            "fiscalYear": "2026",
            "asOf": "2026-12-17",
            "trialPoints": 8,
            "siblingPoints": 7,
            "points": 15,
            "calculatedScore": 27.5,
            "members": 223,
            "rate": 6.726457399103139,
            "pointScore": 12.5,
            "rateScore": 62.5,
            "weights": {
              "points": 70,
              "rate": 30
            },
            "status": "算出可能",
            "denominatorBasis": "operational-members-at-asof"
          }
        }
      },
      {
        "id": "D",
        "rank": 3,
        "members": 211,
        "overall": 47,
        "metrics": {
          "retention": 55,
          "admission": 38,
          "event": 50,
          "growth": 13,
          "family": 88
        },
        "metricEvidence": {
          "version": "metric-evidence-v1",
          "asOf": "2026-12-17",
          "retention": {
            "periods": [
              {
                "key": "m3",
                "label": "3か月",
                "months": 3,
                "weight": 1,
                "sample": 252,
                "retained": 243,
                "exited": 9,
                "rate": 96.4,
                "relativeScore": 12.5,
                "scored": true
              },
              {
                "key": "m6",
                "label": "6か月",
                "months": 6,
                "weight": 2,
                "sample": 239,
                "retained": 221,
                "exited": 18,
                "rate": 92.5,
                "relativeScore": 37.5,
                "scored": true
              },
              {
                "key": "m12",
                "label": "12か月",
                "months": 12,
                "weight": 3,
                "sample": 183,
                "retained": 145,
                "exited": 38,
                "rate": 79.2,
                "relativeScore": 37.5,
                "scored": true
              },
              {
                "key": "y2",
                "label": "2年",
                "months": 24,
                "weight": 4,
                "sample": 40,
                "retained": 26,
                "exited": 14,
                "rate": 65,
                "relativeScore": 87.5,
                "scored": true
              },
              {
                "key": "y3",
                "label": "3年",
                "months": 36,
                "weight": 5,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y4",
                "label": "4年",
                "months": 48,
                "weight": 6,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y5",
                "label": "5年",
                "months": 60,
                "weight": 7,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y6",
                "label": "6年",
                "months": 72,
                "weight": 8,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              }
            ],
            "weightedIndex": 55
          },
          "admission": {
            "trials": 118,
            "admissions": 79,
            "rate": 66.9,
            "previousRate": 62.5,
            "yoyDelta": 4.4,
            "relativeScore": 37.5
          },
          "event": {
            "averageRate": 11.9,
            "participationScore": 37.3,
            "repeatRate": 37.9,
            "repeatScore": 80.8,
            "score": 50,
            "participationWeight": 70,
            "repeatWeight": 30
          },
          "growth": {
            "top10": 5,
            "top10to20": 10,
            "top20to30": 9,
            "relativeScore": 12.5,
            "top30Children": 19,
            "weightedPoints": 44,
            "status": "算出済",
            "competitionCount": 2,
            "competitionRows": 1068
          },
          "family": {
            "definition": "referral-volume-rate-v2",
            "fiscalYear": "2026",
            "asOf": "2026-12-17",
            "trialPoints": 20,
            "siblingPoints": 11,
            "points": 31,
            "calculatedScore": 87.5,
            "members": 211,
            "rate": 14.691943127962084,
            "pointScore": 87.5,
            "rateScore": 87.5,
            "weights": {
              "points": 70,
              "rate": 30
            },
            "status": "算出可能",
            "denominatorBasis": "operational-members-at-asof"
          }
        }
      }
    ],
    "memberDefinition": {
      "id": "operational-person-v1",
      "label": "人物単位運用会員"
    },
    "admissions": {
      "asOf": "2026-12-17",
      "definition": "member-master-admission-date-annual-v1",
      "fiscalYear": "2026",
      "futureAdmissionCount": 0,
      "reEnrollmentPolicy": "including-reenrollment",
      "teams": {
        "A": {
          "cumulative": 141
        },
        "B": {
          "cumulative": 115
        },
        "C": {
          "cumulative": 88
        },
        "D": {
          "cumulative": 87
        }
      }
    },
    "metricDefinitions": {
      "family": "referral-volume-rate-v2",
      "retention": "historical-retained-forward-confirmed-v2"
    }
  },
  "scoreGuide": [
    {
      "value": 0,
      "label": "LOW"
    },
    {
      "value": 50,
      "label": "MID"
    },
    {
      "value": 80,
      "label": "STRONG"
    },
    {
      "value": 100,
      "label": "MAX"
    }
  ],
  "weights": [
    {
      "key": "retention",
      "label": "定着力",
      "value": 30
    },
    {
      "key": "admission",
      "label": "年度入会力",
      "value": 20
    },
    {
      "key": "growth",
      "label": "成長力",
      "value": 20
    },
    {
      "key": "event",
      "label": "イベント力",
      "value": 15
    },
    {
      "key": "family",
      "label": "紹介力",
      "value": 15
    }
  ],
  "metricLabels": {
    "retention": "定着力",
    "admission": "年度入会力",
    "event": "イベント力",
    "growth": "成長力",
    "family": "紹介力"
  },
  "teams": [
    {
      "id": "A",
      "rank": 1,
      "members": 345,
      "monthlyDelta": -5,
      "overall": 76,
      "status": "算出済",
      "metrics": {
        "retention": 75,
        "admission": 88,
        "event": 76,
        "growth": 88,
        "family": 48
      },
      "benchmark": {
        "retention12mRate": 82.6,
        "retention12mSample": 523,
        "admissionRate": 88,
        "admissionPreviousRate": 83.3,
        "admissionYoYDelta": 4.7,
        "eventRate": 21.4,
        "repeatRate": 45.6,
        "referralPoints": 22,
        "referralRate": 6.3768115942028984,
        "referralMembers": 345
      },
      "metricEvidence": {
        "version": "metric-evidence-v1",
        "asOf": "2026-12-18",
        "retention": {
          "periods": [
            {
              "key": "m3",
              "label": "3か月",
              "months": 3,
              "weight": 1,
              "sample": 652,
              "retained": 642,
              "exited": 10,
              "rate": 98.5,
              "relativeScore": 62.5,
              "scored": true
            },
            {
              "key": "m6",
              "label": "6か月",
              "months": 6,
              "weight": 2,
              "sample": 609,
              "retained": 578,
              "exited": 31,
              "rate": 94.9,
              "relativeScore": 87.5,
              "scored": true
            },
            {
              "key": "m12",
              "label": "12か月",
              "months": 12,
              "weight": 3,
              "sample": 523,
              "retained": 432,
              "exited": 91,
              "rate": 82.6,
              "relativeScore": 87.5,
              "scored": true
            },
            {
              "key": "y2",
              "label": "2年",
              "months": 24,
              "weight": 4,
              "sample": 434,
              "retained": 254,
              "exited": 180,
              "rate": 58.5,
              "relativeScore": 62.5,
              "scored": true
            },
            {
              "key": "y3",
              "label": "3年",
              "months": 36,
              "weight": 5,
              "sample": 290,
              "retained": 120,
              "exited": 170,
              "rate": 41.4,
              "relativeScore": 75,
              "scored": true
            },
            {
              "key": "y4",
              "label": "4年",
              "months": 48,
              "weight": 6,
              "sample": 178,
              "retained": 56,
              "exited": 122,
              "rate": 31.5,
              "relativeScore": null,
              "scored": false
            },
            {
              "key": "y5",
              "label": "5年",
              "months": 60,
              "weight": 7,
              "sample": 56,
              "retained": 10,
              "exited": 46,
              "rate": 17.9,
              "relativeScore": null,
              "scored": false
            },
            {
              "key": "y6",
              "label": "6年",
              "months": 72,
              "weight": 8,
              "sample": 0,
              "retained": null,
              "exited": null,
              "rate": null,
              "relativeScore": null,
              "scored": false
            }
          ],
          "weightedIndex": 75
        },
        "admission": {
          "trials": 150,
          "admissions": 132,
          "rate": 88,
          "previousRate": 83.3,
          "yoyDelta": 4.7,
          "relativeScore": 87.5
        },
        "event": {
          "averageRate": 21.4,
          "participationScore": 67.2,
          "repeatRate": 45.6,
          "repeatScore": 97.3,
          "score": 76,
          "participationWeight": 70,
          "repeatWeight": 30
        },
        "growth": {
          "top10": 69,
          "top10to20": 48,
          "top20to30": 46,
          "relativeScore": 87.5,
          "top30Children": 86,
          "weightedPoints": 349,
          "status": "算出済",
          "competitionCount": 2,
          "competitionRows": 1068
        },
        "family": {
          "definition": "referral-volume-rate-v2",
          "fiscalYear": "2026",
          "asOf": "2026-12-18",
          "trialPoints": 12,
          "siblingPoints": 10,
          "points": 22,
          "calculatedScore": 47.5,
          "members": 345,
          "rate": 6.3768115942028984,
          "pointScore": 62.5,
          "rateScore": 12.5,
          "weights": {
            "points": 70,
            "rate": 30
          },
          "status": "算出可能",
          "denominatorBasis": "operational-members-at-asof"
        }
      },
      "note": "評価根拠｜【定着力】3か月 642/652人継続・非継続10人（98.5%・相対点62.5）、6か月 578/609人継続・非継続31人（94.9%・相対点87.5）、12か月 432/523人継続・非継続91人（82.6%・相対点87.5）、2年 254/434人継続・非継続180人（58.5%・相対点62.5）、3年 120/290人継続・非継続170人（41.4%・相対点75.0）。対象20人未満、または比較可能チームが1つだけの期間は採点から除外し、期間が長いほど1〜8倍で重く全チームの相対順位を加重した結果75点です。 【年度入会力】150人体験のうち132人入会、年度の体験→入会率88.0%（前年同期間83.3%）。全チームの年度入会率を相対評価して88点です。前年同期間率は説明用で、現在点は今年度入会率の相対位置で決まります。 【イベント力】一般会員対象イベントの平均参加率21.4%と継続参加率45.6%を、参加70%・継続30%で統合して76点です。大会参加者限定練習は除外しています。 【成長力】2大会・順位1,068件を対象に、上位10% 69件、10〜20% 48件、20〜30% 46件、上位30%の子ども86人、加重点349点。全チームの相対評価で88点です。 【紹介力】2026年度の紹介22ポイント（紹介体験12人・兄弟姉妹入会10人）。子ども1人につき1ポイントで、同じ家庭の複数紹介も人数分を加算します。紹介者未入力は0点、判別できた既存会員の兄弟姉妹入会は加点。同じ子の再体験・入会は重複加算しません。紹介率は22pt÷基準日の会員345人＝6.38％。人数相対点62.5×70％＋紹介率相対点12.5×30％で48点です。年度累計と現在会員数の比なので、会員数の変化でも率は変わります。 2026年12月17日の22→22ポイント。"
    },
    {
      "id": "B",
      "rank": 2,
      "members": 315,
      "monthlyDelta": -7,
      "overall": 54,
      "status": "算出済",
      "metrics": {
        "retention": 40,
        "admission": 63,
        "event": 78,
        "growth": 63,
        "family": 38
      },
      "benchmark": {
        "retention12mRate": 79.4,
        "retention12mSample": 422,
        "admissionRate": 75.8,
        "admissionPreviousRate": 83.5,
        "admissionYoYDelta": -7.7,
        "eventRate": 21.8,
        "repeatRate": 46.9,
        "referralPoints": 21,
        "referralRate": 6.666666666666667,
        "referralMembers": 315
      },
      "metricEvidence": {
        "version": "metric-evidence-v1",
        "asOf": "2026-12-18",
        "retention": {
          "periods": [
            {
              "key": "m3",
              "label": "3か月",
              "months": 3,
              "weight": 1,
              "sample": 526,
              "retained": 519,
              "exited": 7,
              "rate": 98.7,
              "relativeScore": 87.5,
              "scored": true
            },
            {
              "key": "m6",
              "label": "6か月",
              "months": 6,
              "weight": 2,
              "sample": 499,
              "retained": 469,
              "exited": 30,
              "rate": 94,
              "relativeScore": 62.5,
              "scored": true
            },
            {
              "key": "m12",
              "label": "12か月",
              "months": 12,
              "weight": 3,
              "sample": 422,
              "retained": 335,
              "exited": 87,
              "rate": 79.4,
              "relativeScore": 37.5,
              "scored": true
            },
            {
              "key": "y2",
              "label": "2年",
              "months": 24,
              "weight": 4,
              "sample": 326,
              "retained": 189,
              "exited": 137,
              "rate": 58,
              "relativeScore": 37.5,
              "scored": true
            },
            {
              "key": "y3",
              "label": "3年",
              "months": 36,
              "weight": 5,
              "sample": 207,
              "retained": 71,
              "exited": 136,
              "rate": 34.3,
              "relativeScore": 25,
              "scored": true
            },
            {
              "key": "y4",
              "label": "4年",
              "months": 48,
              "weight": 6,
              "sample": 0,
              "retained": null,
              "exited": null,
              "rate": null,
              "relativeScore": null,
              "scored": false
            },
            {
              "key": "y5",
              "label": "5年",
              "months": 60,
              "weight": 7,
              "sample": 0,
              "retained": null,
              "exited": null,
              "rate": null,
              "relativeScore": null,
              "scored": false
            },
            {
              "key": "y6",
              "label": "6年",
              "months": 72,
              "weight": 8,
              "sample": 0,
              "retained": null,
              "exited": null,
              "rate": null,
              "relativeScore": null,
              "scored": false
            }
          ],
          "weightedIndex": 40
        },
        "admission": {
          "trials": 149,
          "admissions": 113,
          "rate": 75.8,
          "previousRate": 83.5,
          "yoyDelta": -7.7,
          "relativeScore": 62.5
        },
        "event": {
          "averageRate": 21.8,
          "participationScore": 68.3,
          "repeatRate": 46.9,
          "repeatScore": 100,
          "score": 78,
          "participationWeight": 70,
          "repeatWeight": 30
        },
        "growth": {
          "top10": 31,
          "top10to20": 37,
          "top20to30": 39,
          "relativeScore": 62.5,
          "top30Children": 65,
          "weightedPoints": 206,
          "status": "算出済",
          "competitionCount": 2,
          "competitionRows": 1068
        },
        "family": {
          "definition": "referral-volume-rate-v2",
          "fiscalYear": "2026",
          "asOf": "2026-12-18",
          "trialPoints": 8,
          "siblingPoints": 13,
          "points": 21,
          "calculatedScore": 37.5,
          "members": 315,
          "rate": 6.666666666666667,
          "pointScore": 37.5,
          "rateScore": 37.5,
          "weights": {
            "points": 70,
            "rate": 30
          },
          "status": "算出可能",
          "denominatorBasis": "operational-members-at-asof"
        }
      },
      "note": "評価根拠｜【定着力】3か月 519/526人継続・非継続7人（98.7%・相対点87.5）、6か月 469/499人継続・非継続30人（94.0%・相対点62.5）、12か月 335/422人継続・非継続87人（79.4%・相対点37.5）、2年 189/326人継続・非継続137人（58.0%・相対点37.5）、3年 71/207人継続・非継続136人（34.3%・相対点25.0）。対象20人未満、または比較可能チームが1つだけの期間は採点から除外し、期間が長いほど1〜8倍で重く全チームの相対順位を加重した結果40点です。 2026年12月17日45点→40点の主因は、12か月はB TEAM自身の率は79.4%→79.4%で実質不変。一方でD TEAMが145/183人・79.2%から147/185人・79.5%へ動き、B TEAMの79.4%を上回ったため、相対点が62.5→37.5となり、定着力へ約-5.0点影響です。 【年度入会力】149人体験のうち113人入会、年度の体験→入会率75.8%（前年同期間83.5%）。全チームの年度入会率を相対評価して63点です。前年同期間率は説明用で、現在点は今年度入会率の相対位置で決まります。 【イベント力】一般会員対象イベントの平均参加率21.8%と継続参加率46.9%を、参加70%・継続30%で統合して78点です。大会参加者限定練習は除外しています。 【成長力】2大会・順位1,068件を対象に、上位10% 31件、10〜20% 37件、20〜30% 39件、上位30%の子ども65人、加重点206点。全チームの相対評価で63点です。 【紹介力】2026年度の紹介21ポイント（紹介体験8人・兄弟姉妹入会13人）。子ども1人につき1ポイントで、同じ家庭の複数紹介も人数分を加算します。紹介者未入力は0点、判別できた既存会員の兄弟姉妹入会は加点。同じ子の再体験・入会は重複加算しません。紹介率は21pt÷基準日の会員315人＝6.67％。人数相対点37.5×70％＋紹介率相対点37.5×30％で38点です。年度累計と現在会員数の比なので、会員数の変化でも率は変わります。 2026年12月17日の21→21ポイント。"
    },
    {
      "id": "C",
      "rank": 4,
      "members": 223,
      "monthlyDelta": -5,
      "overall": 26,
      "status": "算出済",
      "metrics": {
        "retention": 15,
        "admission": 13,
        "event": 52,
        "growth": 38,
        "family": 28
      },
      "benchmark": {
        "retention12mRate": 72.1,
        "retention12mSample": 305,
        "admissionRate": 65.8,
        "admissionPreviousRate": 65.9,
        "admissionYoYDelta": -0.1,
        "eventRate": 12.4,
        "repeatRate": 38.4,
        "referralPoints": 15,
        "referralRate": 6.726457399103139,
        "referralMembers": 223
      },
      "metricEvidence": {
        "version": "metric-evidence-v1",
        "asOf": "2026-12-18",
        "retention": {
          "periods": [
            {
              "key": "m3",
              "label": "3か月",
              "months": 3,
              "weight": 1,
              "sample": 382,
              "retained": 371,
              "exited": 11,
              "rate": 97.1,
              "relativeScore": 37.5,
              "scored": true
            },
            {
              "key": "m6",
              "label": "6か月",
              "months": 6,
              "weight": 2,
              "sample": 369,
              "retained": 332,
              "exited": 37,
              "rate": 90,
              "relativeScore": 12.5,
              "scored": true
            },
            {
              "key": "m12",
              "label": "12か月",
              "months": 12,
              "weight": 3,
              "sample": 305,
              "retained": 220,
              "exited": 85,
              "rate": 72.1,
              "relativeScore": 12.5,
              "scored": true
            },
            {
              "key": "y2",
              "label": "2年",
              "months": 24,
              "weight": 4,
              "sample": 206,
              "retained": 93,
              "exited": 113,
              "rate": 45.1,
              "relativeScore": 12.5,
              "scored": true
            },
            {
              "key": "y3",
              "label": "3年",
              "months": 36,
              "weight": 5,
              "sample": 0,
              "retained": null,
              "exited": null,
              "rate": null,
              "relativeScore": null,
              "scored": false
            },
            {
              "key": "y4",
              "label": "4年",
              "months": 48,
              "weight": 6,
              "sample": 0,
              "retained": null,
              "exited": null,
              "rate": null,
              "relativeScore": null,
              "scored": false
            },
            {
              "key": "y5",
              "label": "5年",
              "months": 60,
              "weight": 7,
              "sample": 0,
              "retained": null,
              "exited": null,
              "rate": null,
              "relativeScore": null,
              "scored": false
            },
            {
              "key": "y6",
              "label": "6年",
              "months": 72,
              "weight": 8,
              "sample": 0,
              "retained": null,
              "exited": null,
              "rate": null,
              "relativeScore": null,
              "scored": false
            }
          ],
          "weightedIndex": 15
        },
        "admission": {
          "trials": 117,
          "admissions": 77,
          "rate": 65.8,
          "previousRate": 65.9,
          "yoyDelta": -0.1,
          "relativeScore": 12.5
        },
        "event": {
          "averageRate": 12.4,
          "participationScore": 38.8,
          "repeatRate": 38.4,
          "repeatScore": 81.9,
          "score": 52,
          "participationWeight": 70,
          "repeatWeight": 30
        },
        "growth": {
          "top10": 12,
          "top10to20": 14,
          "top20to30": 20,
          "relativeScore": 37.5,
          "top30Children": 32,
          "weightedPoints": 84,
          "status": "算出済",
          "competitionCount": 2,
          "competitionRows": 1068
        },
        "family": {
          "definition": "referral-volume-rate-v2",
          "fiscalYear": "2026",
          "asOf": "2026-12-18",
          "trialPoints": 8,
          "siblingPoints": 7,
          "points": 15,
          "calculatedScore": 27.5,
          "members": 223,
          "rate": 6.726457399103139,
          "pointScore": 12.5,
          "rateScore": 62.5,
          "weights": {
            "points": 70,
            "rate": 30
          },
          "status": "算出可能",
          "denominatorBasis": "operational-members-at-asof"
        }
      },
      "note": "評価根拠｜【定着力】3か月 371/382人継続・非継続11人（97.1%・相対点37.5）、6か月 332/369人継続・非継続37人（90.0%・相対点12.5）、12か月 220/305人継続・非継続85人（72.1%・相対点12.5）、2年 93/206人継続・非継続113人（45.1%・相対点12.5）。対象20人未満、または比較可能チームが1つだけの期間は採点から除外し、期間が長いほど1〜8倍で重く全チームの相対順位を加重した結果15点です。 【年度入会力】117人体験のうち77人入会、年度の体験→入会率65.8%（前年同期間65.9%）。全チームの年度入会率を相対評価して13点です。前年同期間率は説明用で、現在点は今年度入会率の相対位置で決まります。 【イベント力】一般会員対象イベントの平均参加率12.4%と継続参加率38.4%を、参加70%・継続30%で統合して52点です。大会参加者限定練習は除外しています。 【成長力】2大会・順位1,068件を対象に、上位10% 12件、10〜20% 14件、20〜30% 20件、上位30%の子ども32人、加重点84点。全チームの相対評価で38点です。 【紹介力】2026年度の紹介15ポイント（紹介体験8人・兄弟姉妹入会7人）。子ども1人につき1ポイントで、同じ家庭の複数紹介も人数分を加算します。紹介者未入力は0点、判別できた既存会員の兄弟姉妹入会は加点。同じ子の再体験・入会は重複加算しません。紹介率は15pt÷基準日の会員223人＝6.73％。人数相対点12.5×70％＋紹介率相対点62.5×30％で28点です。年度累計と現在会員数の比なので、会員数の変化でも率は変わります。 2026年12月17日の15→15ポイント。"
    },
    {
      "id": "D",
      "rank": 3,
      "members": 211,
      "monthlyDelta": -1,
      "overall": 49,
      "status": "算出済",
      "metrics": {
        "retention": 63,
        "admission": 38,
        "event": 50,
        "growth": 13,
        "family": 88
      },
      "benchmark": {
        "retention12mRate": 79.5,
        "retention12mSample": 185,
        "admissionRate": 66.9,
        "admissionPreviousRate": 62.5,
        "admissionYoYDelta": 4.4,
        "eventRate": 11.9,
        "repeatRate": 37.9,
        "referralPoints": 31,
        "referralRate": 14.691943127962084,
        "referralMembers": 211
      },
      "note": "評価根拠｜【定着力】3か月 244/253人継続・非継続9人（96.4%・相対点12.5）、6か月 222/240人継続・非継続18人（92.5%・相対点37.5）、12か月 147/185人継続・非継続38人（79.5%・相対点62.5）、2年 26/40人継続・非継続14人（65.0%・相対点87.5）。対象20人未満、または比較可能チームが1つだけの期間は採点から除外し、期間が長いほど1〜8倍で重く全チームの相対順位を加重した結果63点です。 2026年12月17日55点→63点の主因は、12か月はD TEAM自身は145/183人・79.2%→147/185人・79.5%。一方でB TEAMが335/422人・79.4%から335/422人・79.4%へ動き、D TEAMの79.5%を下回ったため、相対点が37.5→62.5となり、定着力へ約+7.5点影響です。 【年度入会力】118人体験のうち79人入会、年度の体験→入会率66.9%（前年同期間62.5%）。全チームの年度入会率を相対評価して38点です。前年同期間率は説明用で、現在点は今年度入会率の相対位置で決まります。 【イベント力】一般会員対象イベントの平均参加率11.9%と継続参加率37.9%を、参加70%・継続30%で統合して50点です。大会参加者限定練習は除外しています。 【成長力】2大会・順位1,068件を対象に、上位10% 5件、10〜20% 10件、20〜30% 9件、上位30%の子ども19人、加重点44点。全チームの相対評価で13点です。 【紹介力】2026年度の紹介31ポイント（紹介体験20人・兄弟姉妹入会11人）。子ども1人につき1ポイントで、同じ家庭の複数紹介も人数分を加算します。紹介者未入力は0点、判別できた既存会員の兄弟姉妹入会は加点。同じ子の再体験・入会は重複加算しません。紹介率は31pt÷基準日の会員211人＝14.69％。人数相対点87.5×70％＋紹介率相対点87.5×30％で88点です。年度累計と現在会員数の比なので、会員数の変化でも率は変わります。 2026年12月17日の31→31ポイント。\n運用注記｜イベント力は2025年4月のチーム発足後だけを評価しています。",
      "metricEvidence": {
        "version": "metric-evidence-v1",
        "asOf": "2026-12-18",
        "retention": {
          "periods": [
            {
              "key": "m3",
              "label": "3か月",
              "months": 3,
              "weight": 1,
              "sample": 253,
              "retained": 244,
              "exited": 9,
              "rate": 96.4,
              "relativeScore": 12.5,
              "scored": true
            },
            {
              "key": "m6",
              "label": "6か月",
              "months": 6,
              "weight": 2,
              "sample": 240,
              "retained": 222,
              "exited": 18,
              "rate": 92.5,
              "relativeScore": 37.5,
              "scored": true
            },
            {
              "key": "m12",
              "label": "12か月",
              "months": 12,
              "weight": 3,
              "sample": 185,
              "retained": 147,
              "exited": 38,
              "rate": 79.5,
              "relativeScore": 62.5,
              "scored": true
            },
            {
              "key": "y2",
              "label": "2年",
              "months": 24,
              "weight": 4,
              "sample": 40,
              "retained": 26,
              "exited": 14,
              "rate": 65,
              "relativeScore": 87.5,
              "scored": true
            },
            {
              "key": "y3",
              "label": "3年",
              "months": 36,
              "weight": 5,
              "sample": 0,
              "retained": null,
              "exited": null,
              "rate": null,
              "relativeScore": null,
              "scored": false
            },
            {
              "key": "y4",
              "label": "4年",
              "months": 48,
              "weight": 6,
              "sample": 0,
              "retained": null,
              "exited": null,
              "rate": null,
              "relativeScore": null,
              "scored": false
            },
            {
              "key": "y5",
              "label": "5年",
              "months": 60,
              "weight": 7,
              "sample": 0,
              "retained": null,
              "exited": null,
              "rate": null,
              "relativeScore": null,
              "scored": false
            },
            {
              "key": "y6",
              "label": "6年",
              "months": 72,
              "weight": 8,
              "sample": 0,
              "retained": null,
              "exited": null,
              "rate": null,
              "relativeScore": null,
              "scored": false
            }
          ],
          "weightedIndex": 62.5
        },
        "admission": {
          "trials": 118,
          "admissions": 79,
          "rate": 66.9,
          "previousRate": 62.5,
          "yoyDelta": 4.4,
          "relativeScore": 37.5
        },
        "event": {
          "averageRate": 11.9,
          "participationScore": 37.3,
          "repeatRate": 37.9,
          "repeatScore": 80.8,
          "score": 50,
          "participationWeight": 70,
          "repeatWeight": 30
        },
        "growth": {
          "top10": 5,
          "top10to20": 10,
          "top20to30": 9,
          "relativeScore": 12.5,
          "top30Children": 19,
          "weightedPoints": 44,
          "status": "算出済",
          "competitionCount": 2,
          "competitionRows": 1068
        },
        "family": {
          "definition": "referral-volume-rate-v2",
          "fiscalYear": "2026",
          "asOf": "2026-12-18",
          "trialPoints": 20,
          "siblingPoints": 11,
          "points": 31,
          "calculatedScore": 87.5,
          "members": 211,
          "rate": 14.691943127962084,
          "pointScore": 87.5,
          "rateScore": 87.5,
          "weights": {
            "points": 70,
            "rate": 30
          },
          "status": "算出可能",
          "denominatorBasis": "operational-members-at-asof"
        }
      }
    }
  ],
  "methodology": [
    {
      "title": "指標ごとに正規化",
      "body": "定着・入会・成長はパーセンタイル、イベント力は対象実績の歴代MAX到達度。紹介力は紹介人数の相対点70％＋会員数に対する紹介率の相対点30％で表示します。"
    },
    {
      "title": "イベント力は一般会員対象のみ",
      "body": "合同練習会など一般会員が参加できる開催回の平均実参加率70％＋継続参加率30％。参加率の分母は開催日時点の人物単位運用会員です。大会参加者限定の練習は除外します。"
    },
    {
      "title": "発足前・欠損は推測しない",
      "body": "Dチームは2025年4月の発足後だけを評価します。利用できない指標は除外し、参考値・推定値は明記します。"
    }
  ],
  "quality": {
    "completeness": 100,
    "eventCount": 6,
    "eventRecordCount": 8,
    "excludedEventCount": 2,
    "dEvaluationStart": "2025-04-01",
    "competitionCount": 2,
    "competitionRows": 1068,
    "note": "一般会員対象イベント6件を掲載（開催済み練習会の記録8件のうち、大会参加者限定練習2件を除外）。Dは2025年4月発足後のみ評価。会員個人情報・会場名・金額は公開データに含めていません。"
  },
  "memberDefinition": {
    "id": "operational-person-v1",
    "label": "人物単位運用会員"
  },
  "memberMonthlyComparison": {
    "definition": "previous-month-end-v1",
    "previousAsOf": "2026-11-30",
    "previousAsOfLabel": "2026年11月30日",
    "headline": {
      "members": 1112
    },
    "teams": [
      {
        "id": "A",
        "members": 350
      },
      {
        "id": "B",
        "members": 322
      },
      {
        "id": "C",
        "members": 228
      },
      {
        "id": "D",
        "members": 212
      }
    ],
    "memberDefinition": {
      "id": "operational-person-v1",
      "label": "人物単位運用会員"
    },
    "estimate": {
      "method": "unconfirmed-month-end-daily-snapshot",
      "sourceAsOf": "2026-11-30"
    }
  },
  "memberDeltaDefinition": "previous-month-end-v1",
  "metricDefinitions": {
    "family": "referral-volume-rate-v2",
    "retention": "historical-retained-forward-confirmed-v2"
  },
  "admissionHistory": {
    "definition": "member-master-admission-date-monthly-v1",
    "asOf": "2026-12-18",
    "fiscalYear": "2026",
    "months": [
      "2026-04",
      "2026-05",
      "2026-06",
      "2026-07",
      "2026-08",
      "2026-09",
      "2026-10",
      "2026-11",
      "2026-12",
      "2027-01",
      "2027-02",
      "2027-03"
    ],
    "teams": {
      "A": [
        30,
        31,
        13,
        21,
        7,
        17,
        14,
        4,
        4,
        null,
        null,
        null
      ],
      "B": [
        44,
        22,
        6,
        11,
        2,
        13,
        11,
        6,
        0,
        null,
        null,
        null
      ],
      "C": [
        22,
        25,
        13,
        6,
        2,
        3,
        8,
        8,
        1,
        null,
        null,
        null
      ],
      "D": [
        21,
        18,
        8,
        6,
        1,
        10,
        8,
        11,
        4,
        null,
        null,
        null
      ]
    },
    "total": [
      117,
      96,
      40,
      44,
      12,
      43,
      41,
      29,
      9,
      null,
      null,
      null
    ]
  },
  "withdrawalHistory": {
    "definition": "member-retirement-explicit-stop-detected-v1",
    "asOf": "2026-12-18",
    "fiscalYear": "2026",
    "months": [
      "2026-04",
      "2026-05",
      "2026-06",
      "2026-07",
      "2026-08",
      "2026-09",
      "2026-10",
      "2026-11",
      "2026-12",
      "2027-01",
      "2027-02",
      "2027-03"
    ],
    "teams": {
      "A": {
        "unknownMonth": 305,
        "months": [
          {
            "month": "2026-04",
            "explicit": 0,
            "stopped": 0,
            "detected": 0,
            "count": 0,
            "cohortCount": 0,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-05",
            "explicit": 0,
            "stopped": 0,
            "detected": 0,
            "count": 0,
            "cohortCount": 0,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-06",
            "explicit": 0,
            "stopped": 0,
            "detected": 0,
            "count": 0,
            "cohortCount": 0,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-07",
            "explicit": 3,
            "stopped": 0,
            "detected": 0,
            "count": 3,
            "cohortCount": 3,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-08",
            "explicit": 4,
            "stopped": 0,
            "detected": 0,
            "count": 4,
            "cohortCount": 4,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-09",
            "explicit": 7,
            "stopped": 0,
            "detected": 0,
            "count": 7,
            "cohortCount": 7,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-10",
            "explicit": 6,
            "stopped": 0,
            "detected": 0,
            "count": 6,
            "cohortCount": 6,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-11",
            "explicit": 3,
            "stopped": 0,
            "detected": 0,
            "count": 3,
            "cohortCount": 3,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-12",
            "explicit": 7,
            "stopped": 0,
            "detected": 0,
            "count": 7,
            "cohortCount": 7,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          null,
          null,
          null
        ]
      },
      "B": {
        "unknownMonth": 203,
        "months": [
          {
            "month": "2026-04",
            "explicit": 0,
            "stopped": 0,
            "detected": 0,
            "count": 0,
            "cohortCount": 0,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-05",
            "explicit": 0,
            "stopped": 0,
            "detected": 0,
            "count": 0,
            "cohortCount": 0,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-06",
            "explicit": 0,
            "stopped": 0,
            "detected": 0,
            "count": 0,
            "cohortCount": 0,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-07",
            "explicit": 2,
            "stopped": 0,
            "detected": 0,
            "count": 2,
            "cohortCount": 2,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-08",
            "explicit": 4,
            "stopped": 0,
            "detected": 0,
            "count": 4,
            "cohortCount": 4,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-09",
            "explicit": 9,
            "stopped": 0,
            "detected": 0,
            "count": 9,
            "cohortCount": 9,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-10",
            "explicit": 6,
            "stopped": 0,
            "detected": 0,
            "count": 6,
            "cohortCount": 6,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-11",
            "explicit": 7,
            "stopped": 0,
            "detected": 0,
            "count": 7,
            "cohortCount": 7,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-12",
            "explicit": 0,
            "stopped": 0,
            "detected": 0,
            "count": 0,
            "cohortCount": 0,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          null,
          null,
          null
        ]
      },
      "C": {
        "unknownMonth": 146,
        "months": [
          {
            "month": "2026-04",
            "explicit": 0,
            "stopped": 0,
            "detected": 0,
            "count": 0,
            "cohortCount": 0,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-05",
            "explicit": 0,
            "stopped": 0,
            "detected": 0,
            "count": 0,
            "cohortCount": 0,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-06",
            "explicit": 0,
            "stopped": 0,
            "detected": 0,
            "count": 0,
            "cohortCount": 0,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-07",
            "explicit": 2,
            "stopped": 0,
            "detected": 0,
            "count": 2,
            "cohortCount": 2,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-08",
            "explicit": 1,
            "stopped": 0,
            "detected": 1,
            "count": 2,
            "cohortCount": 2,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-09",
            "explicit": 5,
            "stopped": 0,
            "detected": 0,
            "count": 5,
            "cohortCount": 5,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-10",
            "explicit": 9,
            "stopped": 0,
            "detected": 0,
            "count": 9,
            "cohortCount": 9,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-11",
            "explicit": 4,
            "stopped": 0,
            "detected": 0,
            "count": 4,
            "cohortCount": 4,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-12",
            "explicit": 2,
            "stopped": 0,
            "detected": 0,
            "count": 2,
            "cohortCount": 2,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          null,
          null,
          null
        ]
      },
      "D": {
        "unknownMonth": 50,
        "months": [
          {
            "month": "2026-04",
            "explicit": 0,
            "stopped": 0,
            "detected": 0,
            "count": 0,
            "cohortCount": 0,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-05",
            "explicit": 0,
            "stopped": 0,
            "detected": 0,
            "count": 0,
            "cohortCount": 0,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-06",
            "explicit": 0,
            "stopped": 0,
            "detected": 0,
            "count": 0,
            "cohortCount": 0,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-07",
            "explicit": 3,
            "stopped": 0,
            "detected": 0,
            "count": 3,
            "cohortCount": 3,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-08",
            "explicit": 4,
            "stopped": 0,
            "detected": 1,
            "count": 5,
            "cohortCount": 5,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-09",
            "explicit": 2,
            "stopped": 0,
            "detected": 0,
            "count": 2,
            "cohortCount": 2,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-10",
            "explicit": 4,
            "stopped": 0,
            "detected": 0,
            "count": 4,
            "cohortCount": 4,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-11",
            "explicit": 6,
            "stopped": 0,
            "detected": 0,
            "count": 6,
            "cohortCount": 6,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          {
            "month": "2026-12",
            "explicit": 0,
            "stopped": 0,
            "detected": 0,
            "count": 0,
            "cohortCount": 0,
            "missingEntry": 0,
            "denominator": null,
            "rate": null
          },
          null,
          null,
          null
        ]
      }
    },
    "unassigned": 1
  },
  "admissionConversion": {
    "definition": "trial-attendance-fiscal-ytd-v1",
    "asOf": "2026-12-18",
    "fiscalYear": "2026",
    "teams": {
      "A": {
        "trials": 150,
        "admissions": 132,
        "previousTrials": 78,
        "previousAdmissions": 65
      },
      "B": {
        "trials": 149,
        "admissions": 113,
        "previousTrials": 103,
        "previousAdmissions": 86
      },
      "C": {
        "trials": 117,
        "admissions": 77,
        "previousTrials": 126,
        "previousAdmissions": 83
      },
      "D": {
        "trials": 118,
        "admissions": 79,
        "previousTrials": 224,
        "previousAdmissions": 140
      }
    }
  },
  "retentionAvailability": {
    "definition": "historical-retained-forward-confirmed-v2",
    "asOf": "2026-12-18",
    "teams": {
      "A": {
        "confirmedWithdrawals": 16,
        "unknownWithdrawals": 0,
        "historicalWithdrawals": 320,
        "billingWithdrawals": 0,
        "rosterDateWithdrawals": 0,
        "scoreAvailable": true
      },
      "B": {
        "confirmedWithdrawals": 13,
        "unknownWithdrawals": 0,
        "historicalWithdrawals": 220,
        "billingWithdrawals": 0,
        "rosterDateWithdrawals": 0,
        "scoreAvailable": true
      },
      "C": {
        "confirmedWithdrawals": 14,
        "unknownWithdrawals": 0,
        "historicalWithdrawals": 153,
        "billingWithdrawals": 0,
        "rosterDateWithdrawals": 2,
        "scoreAvailable": true
      },
      "D": {
        "confirmedWithdrawals": 7,
        "unknownWithdrawals": 0,
        "historicalWithdrawals": 60,
        "billingWithdrawals": 0,
        "rosterDateWithdrawals": 3,
        "scoreAvailable": true
      }
    }
  },
  "memberComposition": {
    "definition": "operational-member-composition-v1",
    "memberDefinition": "operational-person-v1",
    "asOf": "2026-12-18",
    "status": "ok",
    "overall": {
      "members": 1094,
      "grade": {
        "preschool": 0,
        "k1": 7,
        "k2": 47,
        "k3": 55,
        "p1": 148,
        "p2": 186,
        "p3": 171,
        "p4": 173,
        "p5": 160,
        "p6": 92,
        "j1": 33,
        "j2": 15,
        "j3": 5,
        "h1": 1,
        "h2": 0,
        "h3": 0,
        "adult": 0,
        "unknown": 1
      },
      "gender": {
        "male": 477,
        "female": 615,
        "other": 0,
        "unknown": 2
      },
      "tenure": {
        "lt3": 98,
        "m3to6": 84,
        "m6to12": 249,
        "y1to2": 286,
        "y2to3": 234,
        "y3to5": 134,
        "y5plus": 8,
        "unknown": 1
      },
      "age": {
        "lt5": 16,
        "a5to6": 133,
        "a7to9": 510,
        "a10to12": 388,
        "a13to15": 45,
        "a16plus": 1,
        "unknown": 1
      },
      "status": {
        "active": 1044,
        "paused": 28,
        "scheduled": 21,
        "unknown": 1
      },
      "entryYear": {
        "2021": 11,
        "2022": 31,
        "2023": 115,
        "2024": 243,
        "2025": 306,
        "2026": 387,
        "unknown": 1
      },
      "summary": {
        "knownTenure": 1093,
        "tenureMonthsTotal": 20252,
        "meanTenureMonths": 18.5,
        "medianTenureMonths": 17
      }
    },
    "teams": {
      "A": {
        "members": 345,
        "grade": {
          "preschool": 0,
          "k1": 4,
          "k2": 17,
          "k3": 10,
          "p1": 51,
          "p2": 52,
          "p3": 58,
          "p4": 47,
          "p5": 56,
          "p6": 25,
          "j1": 13,
          "j2": 8,
          "j3": 3,
          "h1": 1,
          "h2": 0,
          "h3": 0,
          "adult": 0,
          "unknown": 0
        },
        "gender": {
          "male": 161,
          "female": 184,
          "other": 0,
          "unknown": 0
        },
        "tenure": {
          "lt3": 30,
          "m3to6": 39,
          "m6to12": 79,
          "y1to2": 56,
          "y2to3": 63,
          "y3to5": 70,
          "y5plus": 8,
          "unknown": 0
        },
        "age": {
          "lt5": 8,
          "a5to6": 35,
          "a7to9": 161,
          "a10to12": 119,
          "a13to15": 21,
          "a16plus": 1,
          "unknown": 0
        },
        "status": {
          "active": 330,
          "paused": 12,
          "scheduled": 3,
          "unknown": 0
        },
        "entryYear": {
          "2021": 11,
          "2022": 31,
          "2023": 44,
          "2024": 61,
          "2025": 68,
          "2026": 130
        },
        "summary": {
          "knownTenure": 345,
          "tenureMonthsTotal": 7343,
          "meanTenureMonths": 21.3,
          "medianTenureMonths": 15
        }
      },
      "B": {
        "members": 315,
        "grade": {
          "preschool": 0,
          "k1": 1,
          "k2": 13,
          "k3": 25,
          "p1": 38,
          "p2": 40,
          "p3": 49,
          "p4": 52,
          "p5": 51,
          "p6": 34,
          "j1": 6,
          "j2": 3,
          "j3": 2,
          "h1": 0,
          "h2": 0,
          "h3": 0,
          "adult": 0,
          "unknown": 1
        },
        "gender": {
          "male": 136,
          "female": 178,
          "other": 0,
          "unknown": 1
        },
        "tenure": {
          "lt3": 21,
          "m3to6": 26,
          "m6to12": 69,
          "y1to2": 69,
          "y2to3": 65,
          "y3to5": 64,
          "y5plus": 0,
          "unknown": 1
        },
        "age": {
          "lt5": 5,
          "a5to6": 45,
          "a7to9": 131,
          "a10to12": 124,
          "a13to15": 9,
          "a16plus": 0,
          "unknown": 1
        },
        "status": {
          "active": 303,
          "paused": 0,
          "scheduled": 11,
          "unknown": 1
        },
        "entryYear": {
          "2023": 71,
          "2024": 68,
          "2025": 67,
          "2026": 108,
          "unknown": 1
        },
        "summary": {
          "knownTenure": 314,
          "tenureMonthsTotal": 6304,
          "meanTenureMonths": 20.1,
          "medianTenureMonths": 18
        }
      },
      "C": {
        "members": 223,
        "grade": {
          "preschool": 0,
          "k1": 0,
          "k2": 3,
          "k3": 10,
          "p1": 35,
          "p2": 45,
          "p3": 31,
          "p4": 39,
          "p5": 26,
          "p6": 20,
          "j1": 11,
          "j2": 3,
          "j3": 0,
          "h1": 0,
          "h2": 0,
          "h3": 0,
          "adult": 0,
          "unknown": 0
        },
        "gender": {
          "male": 108,
          "female": 115,
          "other": 0,
          "unknown": 0
        },
        "tenure": {
          "lt3": 18,
          "m3to6": 9,
          "m6to12": 52,
          "y1to2": 63,
          "y2to3": 81,
          "y3to5": 0,
          "y5plus": 0,
          "unknown": 0
        },
        "age": {
          "lt5": 1,
          "a5to6": 19,
          "a7to9": 113,
          "a10to12": 79,
          "a13to15": 11,
          "a16plus": 0,
          "unknown": 0
        },
        "status": {
          "active": 207,
          "paused": 12,
          "scheduled": 4,
          "unknown": 0
        },
        "entryYear": {
          "2024": 86,
          "2025": 65,
          "2026": 72
        },
        "summary": {
          "knownTenure": 223,
          "tenureMonthsTotal": 3795,
          "meanTenureMonths": 17,
          "medianTenureMonths": 17
        }
      },
      "D": {
        "members": 211,
        "grade": {
          "preschool": 0,
          "k1": 2,
          "k2": 14,
          "k3": 10,
          "p1": 24,
          "p2": 49,
          "p3": 33,
          "p4": 35,
          "p5": 27,
          "p6": 13,
          "j1": 3,
          "j2": 1,
          "j3": 0,
          "h1": 0,
          "h2": 0,
          "h3": 0,
          "adult": 0,
          "unknown": 0
        },
        "gender": {
          "male": 72,
          "female": 138,
          "other": 0,
          "unknown": 1
        },
        "tenure": {
          "lt3": 29,
          "m3to6": 10,
          "m6to12": 49,
          "y1to2": 98,
          "y2to3": 25,
          "y3to5": 0,
          "y5plus": 0,
          "unknown": 0
        },
        "age": {
          "lt5": 2,
          "a5to6": 34,
          "a7to9": 105,
          "a10to12": 66,
          "a13to15": 4,
          "a16plus": 0,
          "unknown": 0
        },
        "status": {
          "active": 204,
          "paused": 4,
          "scheduled": 3,
          "unknown": 0
        },
        "entryYear": {
          "2024": 28,
          "2025": 106,
          "2026": 77
        },
        "summary": {
          "knownTenure": 211,
          "tenureMonthsTotal": 2810,
          "meanTenureMonths": 13.3,
          "medianTenureMonths": 14
        }
      }
    }
  },
  "admissionConversionHistory": {
    "status": "ok",
    "definition": "trial-attendance-fiscal-monthly-v1",
    "asOf": "2026-12-18",
    "fiscalYear": "2026",
    "months": [
      "2026-04",
      "2026-05",
      "2026-06",
      "2026-07",
      "2026-08",
      "2026-09",
      "2026-10",
      "2026-11",
      "2026-12",
      "2027-01",
      "2027-02",
      "2027-03"
    ],
    "teams": {
      "A": {
        "trials": [
          35,
          33,
          17,
          18,
          6,
          19,
          14,
          4,
          4,
          null,
          null,
          null
        ],
        "admissions": [
          33,
          26,
          13,
          18,
          5,
          17,
          13,
          4,
          3,
          null,
          null,
          null
        ]
      },
      "B": {
        "trials": [
          61,
          21,
          15,
          10,
          0,
          17,
          20,
          5,
          0,
          null,
          null,
          null
        ],
        "admissions": [
          49,
          18,
          8,
          10,
          0,
          14,
          10,
          4,
          0,
          null,
          null,
          null
        ]
      },
      "C": {
        "trials": [
          28,
          38,
          15,
          9,
          1,
          4,
          11,
          7,
          4,
          null,
          null,
          null
        ],
        "admissions": [
          22,
          23,
          8,
          6,
          0,
          3,
          8,
          6,
          1,
          null,
          null,
          null
        ]
      },
      "D": {
        "trials": [
          42,
          21,
          7,
          7,
          2,
          11,
          13,
          14,
          1,
          null,
          null,
          null
        ],
        "admissions": [
          23,
          15,
          5,
          5,
          2,
          11,
          5,
          12,
          1,
          null,
          null,
          null
        ]
      }
    },
    "total": {
      "trials": [
        166,
        113,
        54,
        44,
        9,
        51,
        58,
        30,
        9,
        null,
        null,
        null
      ],
      "admissions": [
        127,
        82,
        34,
        39,
        7,
        45,
        36,
        26,
        5,
        null,
        null,
        null
      ]
    }
  },
  "acquisitionHistory": {
    "definition": "club-discovery-source-v1",
    "status": "ok",
    "asOf": "2026-12-18",
    "since": "2026-11-02",
    "timezone": "Asia/Tokyo",
    "teams": {
      "A": {
        "flyer": 2,
        "referral": 6,
        "other": 4,
        "unknown": 0,
        "total": 12
      },
      "B": {
        "flyer": 4,
        "referral": 0,
        "other": 0,
        "unknown": 0,
        "total": 4
      },
      "C": {
        "flyer": 3,
        "referral": 2,
        "other": 3,
        "unknown": 0,
        "total": 8
      },
      "D": {
        "flyer": 0,
        "referral": 7,
        "other": 0,
        "unknown": 0,
        "total": 7
      },
      "E": {
        "flyer": 37,
        "referral": 4,
        "other": 1,
        "unknown": 0,
        "total": 42
      }
    },
    "months": [
      {
        "month": "2026-11",
        "teams": {
          "A": {
            "flyer": 1,
            "referral": 4,
            "other": 2,
            "unknown": 0,
            "total": 7
          },
          "B": {
            "flyer": 4,
            "referral": 0,
            "other": 0,
            "unknown": 0,
            "total": 4
          },
          "C": {
            "flyer": 3,
            "referral": 2,
            "other": 2,
            "unknown": 0,
            "total": 7
          },
          "D": {
            "flyer": 0,
            "referral": 7,
            "other": 0,
            "unknown": 0,
            "total": 7
          },
          "E": {
            "flyer": 28,
            "referral": 2,
            "other": 1,
            "unknown": 0,
            "total": 31
          }
        }
      },
      {
        "month": "2026-12",
        "teams": {
          "A": {
            "flyer": 1,
            "referral": 2,
            "other": 2,
            "unknown": 0,
            "total": 5
          },
          "B": {
            "flyer": 0,
            "referral": 0,
            "other": 0,
            "unknown": 0,
            "total": 0
          },
          "C": {
            "flyer": 0,
            "referral": 0,
            "other": 1,
            "unknown": 0,
            "total": 1
          },
          "D": {
            "flyer": 0,
            "referral": 0,
            "other": 0,
            "unknown": 0,
            "total": 0
          },
          "E": {
            "flyer": 9,
            "referral": 2,
            "other": 0,
            "unknown": 0,
            "total": 11
          }
        }
      }
    ]
  },
  "eTeam": {
    "asOf": "2026-12-18",
    "members": 19,
    "allMembers": 1113,
    "definition": "trial-attendance-fiscal-ytd-v1",
    "annual": {
      "trials": 35,
      "admissions": 19,
      "previousTrials": 0,
      "previousAdmissions": 0
    },
    "memberMonthlyComparison": {
      "asOf": "2026-11-30",
      "members": 9
    },
    "metrics": {
      "definition": "common-team-metrics-v1",
      "asOf": "2026-12-18",
      "admissions": 19,
      "retention": {
        "periods": [
          {
            "key": "m3",
            "label": "3か月",
            "months": 3,
            "weight": 1,
            "sample": 0,
            "retained": null,
            "exited": null,
            "rate": null,
            "relativeScore": null,
            "scored": false
          },
          {
            "key": "m6",
            "label": "6か月",
            "months": 6,
            "weight": 2,
            "sample": 0,
            "retained": null,
            "exited": null,
            "rate": null,
            "relativeScore": null,
            "scored": false
          },
          {
            "key": "m12",
            "label": "12か月",
            "months": 12,
            "weight": 3,
            "sample": 0,
            "retained": null,
            "exited": null,
            "rate": null,
            "relativeScore": null,
            "scored": false
          },
          {
            "key": "y2",
            "label": "2年",
            "months": 24,
            "weight": 4,
            "sample": 0,
            "retained": null,
            "exited": null,
            "rate": null,
            "relativeScore": null,
            "scored": false
          },
          {
            "key": "y3",
            "label": "3年",
            "months": 36,
            "weight": 5,
            "sample": 0,
            "retained": null,
            "exited": null,
            "rate": null,
            "relativeScore": null,
            "scored": false
          },
          {
            "key": "y4",
            "label": "4年",
            "months": 48,
            "weight": 6,
            "sample": 0,
            "retained": null,
            "exited": null,
            "rate": null,
            "relativeScore": null,
            "scored": false
          },
          {
            "key": "y5",
            "label": "5年",
            "months": 60,
            "weight": 7,
            "sample": 0,
            "retained": null,
            "exited": null,
            "rate": null,
            "relativeScore": null,
            "scored": false
          },
          {
            "key": "y6",
            "label": "6年",
            "months": 72,
            "weight": 8,
            "sample": 0,
            "retained": null,
            "exited": null,
            "rate": null,
            "relativeScore": null,
            "scored": false
          }
        ],
        "weightedIndex": null
      },
      "unknownWithdrawals": 0,
      "growth": {
        "top10": 0,
        "top10to20": 0,
        "top20to30": 0,
        "top30Children": 0,
        "weightedPoints": 0,
        "status": "履歴待ち"
      },
      "family": {
        "definition": "referral-volume-rate-v2",
        "trialPoints": 4,
        "siblingPoints": 2,
        "points": 6,
        "members": 19,
        "rate": 31.57894736842105,
        "weights": {
          "points": 70,
          "rate": 30
        },
        "denominatorBasis": "operational-members-at-asof"
      },
      "event": {
        "eventCount": 0,
        "averageRate": null,
        "participants": 0,
        "repeated": 0,
        "repeatRate": null,
        "participationWeight": 70,
        "repeatWeight": 30
      },
      "events": [
        {
          "startDate": "2026-08-09",
          "endDate": "2026-08-23",
          "participants": null,
          "members": null,
          "rate": null,
          "eligible": false
        },
        {
          "startDate": "2026-06-28",
          "endDate": "2026-07-26",
          "participants": null,
          "members": null,
          "rate": null,
          "eligible": false
        },
        {
          "startDate": "2026-02-22",
          "endDate": "2026-02-22",
          "participants": null,
          "members": null,
          "rate": null,
          "eligible": false
        },
        {
          "startDate": "2025-11-24",
          "endDate": "2025-12-14",
          "participants": null,
          "members": null,
          "rate": null,
          "eligible": false
        },
        {
          "startDate": "2025-08-03",
          "endDate": "2025-08-03",
          "participants": null,
          "members": null,
          "rate": null,
          "eligible": false
        },
        {
          "startDate": "2024-08-03",
          "endDate": "2024-08-25",
          "participants": null,
          "members": null,
          "rate": null,
          "eligible": false
        }
      ],
      "curve": [
        {
          "months": 1,
          "rate": null,
          "sample": 5
        },
        {
          "months": 3,
          "rate": null,
          "sample": 0
        },
        {
          "months": 6,
          "rate": null,
          "sample": 0
        },
        {
          "months": 9,
          "rate": null,
          "sample": 0
        },
        {
          "months": 12,
          "rate": null,
          "sample": 0
        },
        {
          "months": 18,
          "rate": null,
          "sample": 0
        },
        {
          "months": 24,
          "rate": null,
          "sample": 0
        },
        {
          "months": 36,
          "rate": null,
          "sample": 0
        },
        {
          "months": 48,
          "rate": null,
          "sample": 0
        },
        {
          "months": 60,
          "rate": null,
          "sample": 0
        },
        {
          "months": 72,
          "rate": null,
          "sample": 0
        }
      ],
      "schoolAge": {
        "samples": [
          0,
          0,
          0,
          0
        ],
        "rates": [
          null,
          null,
          null,
          null
        ]
      }
    },
    "analysis": {
      "today": {
        "asOf": "2026-12-18",
        "status": "ok",
        "count": 0
      },
      "admissionHistory": {
        "definition": "member-master-admission-date-monthly-v1",
        "asOf": "2026-12-18",
        "fiscalYear": "2026",
        "months": [
          "2026-04",
          "2026-05",
          "2026-06",
          "2026-07",
          "2026-08",
          "2026-09",
          "2026-10",
          "2026-11",
          "2026-12",
          "2027-01",
          "2027-02",
          "2027-03"
        ],
        "teams": {
          "A": [
            30,
            31,
            13,
            21,
            7,
            17,
            14,
            4,
            4,
            null,
            null,
            null
          ],
          "B": [
            44,
            22,
            6,
            11,
            2,
            13,
            11,
            6,
            0,
            null,
            null,
            null
          ],
          "C": [
            22,
            25,
            13,
            6,
            2,
            3,
            8,
            8,
            1,
            null,
            null,
            null
          ],
          "D": [
            21,
            18,
            8,
            6,
            1,
            10,
            8,
            11,
            4,
            null,
            null,
            null
          ],
          "E": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            11,
            8,
            null,
            null,
            null
          ]
        },
        "total": [
          117,
          96,
          40,
          44,
          12,
          43,
          41,
          40,
          17,
          null,
          null,
          null
        ]
      },
      "withdrawalHistory": {
        "definition": "member-retirement-explicit-stop-detected-v1",
        "asOf": "2026-12-18",
        "fiscalYear": "2026",
        "months": [
          "2026-04",
          "2026-05",
          "2026-06",
          "2026-07",
          "2026-08",
          "2026-09",
          "2026-10",
          "2026-11",
          "2026-12",
          "2027-01",
          "2027-02",
          "2027-03"
        ],
        "teams": {
          "A": {
            "unknownMonth": 305,
            "months": [
              {
                "month": "2026-04",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-05",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-06",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-07",
                "explicit": 3,
                "stopped": 0,
                "detected": 0,
                "count": 3,
                "cohortCount": 3,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-08",
                "explicit": 4,
                "stopped": 0,
                "detected": 0,
                "count": 4,
                "cohortCount": 4,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-09",
                "explicit": 7,
                "stopped": 0,
                "detected": 0,
                "count": 7,
                "cohortCount": 7,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-10",
                "explicit": 6,
                "stopped": 0,
                "detected": 0,
                "count": 6,
                "cohortCount": 6,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-11",
                "explicit": 3,
                "stopped": 0,
                "detected": 0,
                "count": 3,
                "cohortCount": 3,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-12",
                "explicit": 7,
                "stopped": 0,
                "detected": 0,
                "count": 7,
                "cohortCount": 7,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              null,
              null,
              null
            ]
          },
          "B": {
            "unknownMonth": 203,
            "months": [
              {
                "month": "2026-04",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-05",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-06",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-07",
                "explicit": 2,
                "stopped": 0,
                "detected": 0,
                "count": 2,
                "cohortCount": 2,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-08",
                "explicit": 4,
                "stopped": 0,
                "detected": 0,
                "count": 4,
                "cohortCount": 4,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-09",
                "explicit": 9,
                "stopped": 0,
                "detected": 0,
                "count": 9,
                "cohortCount": 9,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-10",
                "explicit": 6,
                "stopped": 0,
                "detected": 0,
                "count": 6,
                "cohortCount": 6,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-11",
                "explicit": 7,
                "stopped": 0,
                "detected": 0,
                "count": 7,
                "cohortCount": 7,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-12",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              null,
              null,
              null
            ]
          },
          "C": {
            "unknownMonth": 146,
            "months": [
              {
                "month": "2026-04",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-05",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-06",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-07",
                "explicit": 2,
                "stopped": 0,
                "detected": 0,
                "count": 2,
                "cohortCount": 2,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-08",
                "explicit": 1,
                "stopped": 0,
                "detected": 1,
                "count": 2,
                "cohortCount": 2,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-09",
                "explicit": 5,
                "stopped": 0,
                "detected": 0,
                "count": 5,
                "cohortCount": 5,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-10",
                "explicit": 9,
                "stopped": 0,
                "detected": 0,
                "count": 9,
                "cohortCount": 9,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-11",
                "explicit": 4,
                "stopped": 0,
                "detected": 0,
                "count": 4,
                "cohortCount": 4,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-12",
                "explicit": 2,
                "stopped": 0,
                "detected": 0,
                "count": 2,
                "cohortCount": 2,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              null,
              null,
              null
            ]
          },
          "D": {
            "unknownMonth": 50,
            "months": [
              {
                "month": "2026-04",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-05",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-06",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-07",
                "explicit": 3,
                "stopped": 0,
                "detected": 0,
                "count": 3,
                "cohortCount": 3,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-08",
                "explicit": 4,
                "stopped": 0,
                "detected": 1,
                "count": 5,
                "cohortCount": 5,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-09",
                "explicit": 2,
                "stopped": 0,
                "detected": 0,
                "count": 2,
                "cohortCount": 2,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-10",
                "explicit": 4,
                "stopped": 0,
                "detected": 0,
                "count": 4,
                "cohortCount": 4,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-11",
                "explicit": 6,
                "stopped": 0,
                "detected": 0,
                "count": 6,
                "cohortCount": 6,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-12",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              null,
              null,
              null
            ]
          },
          "E": {
            "unknownMonth": 0,
            "months": [
              {
                "month": "2026-04",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-05",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-06",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-07",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-08",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-09",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-10",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-11",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              {
                "month": "2026-12",
                "explicit": 0,
                "stopped": 0,
                "detected": 0,
                "count": 0,
                "cohortCount": 0,
                "missingEntry": 0,
                "denominator": null,
                "rate": null
              },
              null,
              null,
              null
            ]
          }
        },
        "unassigned": 1
      },
      "admissionConversionHistory": {
        "status": "ok",
        "definition": "trial-attendance-fiscal-monthly-v1",
        "asOf": "2026-12-18",
        "fiscalYear": "2026",
        "months": [
          "2026-04",
          "2026-05",
          "2026-06",
          "2026-07",
          "2026-08",
          "2026-09",
          "2026-10",
          "2026-11",
          "2026-12",
          "2027-01",
          "2027-02",
          "2027-03"
        ],
        "teams": {
          "A": {
            "trials": [
              35,
              33,
              17,
              18,
              6,
              19,
              14,
              4,
              4,
              null,
              null,
              null
            ],
            "admissions": [
              33,
              26,
              13,
              18,
              5,
              17,
              13,
              4,
              3,
              null,
              null,
              null
            ]
          },
          "B": {
            "trials": [
              61,
              21,
              15,
              10,
              0,
              17,
              20,
              5,
              0,
              null,
              null,
              null
            ],
            "admissions": [
              49,
              18,
              8,
              10,
              0,
              14,
              10,
              4,
              0,
              null,
              null,
              null
            ]
          },
          "C": {
            "trials": [
              28,
              38,
              15,
              9,
              1,
              4,
              11,
              7,
              4,
              null,
              null,
              null
            ],
            "admissions": [
              22,
              23,
              8,
              6,
              0,
              3,
              8,
              6,
              1,
              null,
              null,
              null
            ]
          },
          "D": {
            "trials": [
              42,
              21,
              7,
              7,
              2,
              11,
              13,
              14,
              1,
              null,
              null,
              null
            ],
            "admissions": [
              23,
              15,
              5,
              5,
              2,
              11,
              5,
              12,
              1,
              null,
              null,
              null
            ]
          },
          "E": {
            "trials": [
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              17,
              18,
              null,
              null,
              null
            ],
            "admissions": [
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              13,
              6,
              null,
              null,
              null
            ]
          }
        },
        "total": {
          "trials": [
            166,
            113,
            54,
            44,
            9,
            51,
            58,
            47,
            27,
            null,
            null,
            null
          ],
          "admissions": [
            127,
            82,
            34,
            39,
            7,
            45,
            36,
            39,
            11,
            null,
            null,
            null
          ]
        }
      },
      "memberComposition": {
        "definition": "operational-member-composition-v1",
        "memberDefinition": "operational-person-v1",
        "asOf": "2026-12-18",
        "status": "ok",
        "overall": {
          "members": 1113,
          "grade": {
            "preschool": 0,
            "k1": 8,
            "k2": 47,
            "k3": 57,
            "p1": 151,
            "p2": 190,
            "p3": 174,
            "p4": 177,
            "p5": 162,
            "p6": 92,
            "j1": 33,
            "j2": 15,
            "j3": 5,
            "h1": 1,
            "h2": 0,
            "h3": 0,
            "adult": 0,
            "unknown": 1
          },
          "gender": {
            "male": 484,
            "female": 627,
            "other": 0,
            "unknown": 2
          },
          "tenure": {
            "lt3": 117,
            "m3to6": 84,
            "m6to12": 249,
            "y1to2": 286,
            "y2to3": 234,
            "y3to5": 134,
            "y5plus": 8,
            "unknown": 1
          },
          "age": {
            "lt5": 17,
            "a5to6": 136,
            "a7to9": 520,
            "a10to12": 393,
            "a13to15": 45,
            "a16plus": 1,
            "unknown": 1
          },
          "status": {
            "active": 1063,
            "paused": 28,
            "scheduled": 21,
            "unknown": 1
          },
          "entryYear": {
            "2021": 11,
            "2022": 31,
            "2023": 115,
            "2024": 243,
            "2025": 306,
            "2026": 406,
            "unknown": 1
          },
          "summary": {
            "knownTenure": 1112,
            "tenureMonthsTotal": 20257,
            "meanTenureMonths": 18.2,
            "medianTenureMonths": 15
          }
        },
        "teams": {
          "A": {
            "members": 345,
            "grade": {
              "preschool": 0,
              "k1": 4,
              "k2": 17,
              "k3": 10,
              "p1": 51,
              "p2": 52,
              "p3": 58,
              "p4": 47,
              "p5": 56,
              "p6": 25,
              "j1": 13,
              "j2": 8,
              "j3": 3,
              "h1": 1,
              "h2": 0,
              "h3": 0,
              "adult": 0,
              "unknown": 0
            },
            "gender": {
              "male": 161,
              "female": 184,
              "other": 0,
              "unknown": 0
            },
            "tenure": {
              "lt3": 30,
              "m3to6": 39,
              "m6to12": 79,
              "y1to2": 56,
              "y2to3": 63,
              "y3to5": 70,
              "y5plus": 8,
              "unknown": 0
            },
            "age": {
              "lt5": 8,
              "a5to6": 35,
              "a7to9": 161,
              "a10to12": 119,
              "a13to15": 21,
              "a16plus": 1,
              "unknown": 0
            },
            "status": {
              "active": 330,
              "paused": 12,
              "scheduled": 3,
              "unknown": 0
            },
            "entryYear": {
              "2021": 11,
              "2022": 31,
              "2023": 44,
              "2024": 61,
              "2025": 68,
              "2026": 130
            },
            "summary": {
              "knownTenure": 345,
              "tenureMonthsTotal": 7343,
              "meanTenureMonths": 21.3,
              "medianTenureMonths": 15
            }
          },
          "B": {
            "members": 315,
            "grade": {
              "preschool": 0,
              "k1": 1,
              "k2": 13,
              "k3": 25,
              "p1": 38,
              "p2": 40,
              "p3": 49,
              "p4": 52,
              "p5": 51,
              "p6": 34,
              "j1": 6,
              "j2": 3,
              "j3": 2,
              "h1": 0,
              "h2": 0,
              "h3": 0,
              "adult": 0,
              "unknown": 1
            },
            "gender": {
              "male": 136,
              "female": 178,
              "other": 0,
              "unknown": 1
            },
            "tenure": {
              "lt3": 21,
              "m3to6": 26,
              "m6to12": 69,
              "y1to2": 69,
              "y2to3": 65,
              "y3to5": 64,
              "y5plus": 0,
              "unknown": 1
            },
            "age": {
              "lt5": 5,
              "a5to6": 45,
              "a7to9": 131,
              "a10to12": 124,
              "a13to15": 9,
              "a16plus": 0,
              "unknown": 1
            },
            "status": {
              "active": 303,
              "paused": 0,
              "scheduled": 11,
              "unknown": 1
            },
            "entryYear": {
              "2023": 71,
              "2024": 68,
              "2025": 67,
              "2026": 108,
              "unknown": 1
            },
            "summary": {
              "knownTenure": 314,
              "tenureMonthsTotal": 6304,
              "meanTenureMonths": 20.1,
              "medianTenureMonths": 18
            }
          },
          "C": {
            "members": 223,
            "grade": {
              "preschool": 0,
              "k1": 0,
              "k2": 3,
              "k3": 10,
              "p1": 35,
              "p2": 45,
              "p3": 31,
              "p4": 39,
              "p5": 26,
              "p6": 20,
              "j1": 11,
              "j2": 3,
              "j3": 0,
              "h1": 0,
              "h2": 0,
              "h3": 0,
              "adult": 0,
              "unknown": 0
            },
            "gender": {
              "male": 108,
              "female": 115,
              "other": 0,
              "unknown": 0
            },
            "tenure": {
              "lt3": 18,
              "m3to6": 9,
              "m6to12": 52,
              "y1to2": 63,
              "y2to3": 81,
              "y3to5": 0,
              "y5plus": 0,
              "unknown": 0
            },
            "age": {
              "lt5": 1,
              "a5to6": 19,
              "a7to9": 113,
              "a10to12": 79,
              "a13to15": 11,
              "a16plus": 0,
              "unknown": 0
            },
            "status": {
              "active": 207,
              "paused": 12,
              "scheduled": 4,
              "unknown": 0
            },
            "entryYear": {
              "2024": 86,
              "2025": 65,
              "2026": 72
            },
            "summary": {
              "knownTenure": 223,
              "tenureMonthsTotal": 3795,
              "meanTenureMonths": 17,
              "medianTenureMonths": 17
            }
          },
          "D": {
            "members": 211,
            "grade": {
              "preschool": 0,
              "k1": 2,
              "k2": 14,
              "k3": 10,
              "p1": 24,
              "p2": 49,
              "p3": 33,
              "p4": 35,
              "p5": 27,
              "p6": 13,
              "j1": 3,
              "j2": 1,
              "j3": 0,
              "h1": 0,
              "h2": 0,
              "h3": 0,
              "adult": 0,
              "unknown": 0
            },
            "gender": {
              "male": 72,
              "female": 138,
              "other": 0,
              "unknown": 1
            },
            "tenure": {
              "lt3": 29,
              "m3to6": 10,
              "m6to12": 49,
              "y1to2": 98,
              "y2to3": 25,
              "y3to5": 0,
              "y5plus": 0,
              "unknown": 0
            },
            "age": {
              "lt5": 2,
              "a5to6": 34,
              "a7to9": 105,
              "a10to12": 66,
              "a13to15": 4,
              "a16plus": 0,
              "unknown": 0
            },
            "status": {
              "active": 204,
              "paused": 4,
              "scheduled": 3,
              "unknown": 0
            },
            "entryYear": {
              "2024": 28,
              "2025": 106,
              "2026": 77
            },
            "summary": {
              "knownTenure": 211,
              "tenureMonthsTotal": 2810,
              "meanTenureMonths": 13.3,
              "medianTenureMonths": 14
            }
          },
          "E": {
            "members": 19,
            "grade": {
              "preschool": 0,
              "k1": 1,
              "k2": 0,
              "k3": 2,
              "p1": 3,
              "p2": 4,
              "p3": 3,
              "p4": 4,
              "p5": 2,
              "p6": 0,
              "j1": 0,
              "j2": 0,
              "j3": 0,
              "h1": 0,
              "h2": 0,
              "h3": 0,
              "adult": 0,
              "unknown": 0
            },
            "gender": {
              "male": 7,
              "female": 12,
              "other": 0,
              "unknown": 0
            },
            "tenure": {
              "lt3": 19,
              "m3to6": 0,
              "m6to12": 0,
              "y1to2": 0,
              "y2to3": 0,
              "y3to5": 0,
              "y5plus": 0,
              "unknown": 0
            },
            "age": {
              "lt5": 1,
              "a5to6": 3,
              "a7to9": 10,
              "a10to12": 5,
              "a13to15": 0,
              "a16plus": 0,
              "unknown": 0
            },
            "status": {
              "active": 19,
              "paused": 0,
              "scheduled": 0,
              "unknown": 0
            },
            "entryYear": {
              "2026": 19
            },
            "summary": {
              "knownTenure": 19,
              "tenureMonthsTotal": 5,
              "meanTenureMonths": 0.3,
              "medianTenureMonths": 0
            }
          }
        }
      }
    },
    "previous": {
      "asOf": "2026-12-17",
      "team": {
        "id": "E",
        "members": 19,
        "monthlyDelta": 10,
        "rank": null,
        "overall": 0,
        "status": "算出済",
        "metrics": {
          "retention": null,
          "admission": 47.05882352941176,
          "growth": 0,
          "event": null,
          "family": 31.57894736842105
        },
        "benchmark": {
          "retention12mRate": null,
          "retention12mSample": 0,
          "admissionRate": 47.05882352941176,
          "admissionPreviousRate": null,
          "admissionYoYDelta": null,
          "eventRate": null,
          "repeatRate": null,
          "referralPoints": 6,
          "referralRate": 31.57894736842105,
          "referralMembers": 19
        },
        "metricEvidence": {
          "version": "metric-evidence-v1",
          "asOf": "2026-12-17",
          "retention": {
            "periods": [
              {
                "key": "m3",
                "label": "3か月",
                "months": 3,
                "weight": 1,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "m6",
                "label": "6か月",
                "months": 6,
                "weight": 2,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "m12",
                "label": "12か月",
                "months": 12,
                "weight": 3,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y2",
                "label": "2年",
                "months": 24,
                "weight": 4,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y3",
                "label": "3年",
                "months": 36,
                "weight": 5,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y4",
                "label": "4年",
                "months": 48,
                "weight": 6,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y5",
                "label": "5年",
                "months": 60,
                "weight": 7,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y6",
                "label": "6年",
                "months": 72,
                "weight": 8,
                "sample": 0,
                "retained": null,
                "exited": null,
                "rate": null,
                "relativeScore": null,
                "scored": false
              }
            ],
            "weightedIndex": null
          },
          "admission": {
            "trials": 34,
            "admissions": 16,
            "previousTrials": 0,
            "previousAdmissions": 0,
            "rate": 47.05882352941176,
            "previousRate": null,
            "relativeScore": 47.05882352941176
          },
          "growth": {
            "top10": 0,
            "top10to20": 0,
            "top20to30": 0,
            "top30Children": 0,
            "weightedPoints": 0,
            "status": "履歴待ち",
            "competitionCount": 2,
            "competitionRows": 1068
          },
          "family": {
            "definition": "referral-volume-rate-v2",
            "trialPoints": 4,
            "siblingPoints": 2,
            "points": 6,
            "members": 19,
            "rate": 31.57894736842105,
            "weights": {
              "points": 70,
              "rate": 30
            },
            "denominatorBasis": "operational-members-at-asof",
            "fiscalYear": "2026",
            "asOf": "2026-12-17"
          },
          "event": {
            "eventCount": 0,
            "averageRate": null,
            "participants": 0,
            "repeated": 0,
            "repeatRate": null,
            "participationWeight": 70,
            "repeatWeight": 30,
            "participationScore": null,
            "repeatScore": null,
            "score": null
          }
        },
        "note": "共通の対象人数・期間を満たした指標から算出します。定着率は対象20名以上。対象イベントの開催前はイベント力を保留します。"
      },
      "admissions": 19
    }
  }
});
