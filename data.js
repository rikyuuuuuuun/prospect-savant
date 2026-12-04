window.PROSPECT_SAVANT_DATA = Object.freeze({
  "snapshotId": "savant-2026-12-05-0730-trial-ytd-v1",
  "scoreVersion": "v7-operational-member-denominator",
  "asOf": "2026-12-05",
  "asOfLabel": "2026年12月5日",
  "admissions": {
    "asOf": "2026-12-05",
    "definition": "member-master-admission-date-annual-v1",
    "fiscalYear": "2026",
    "futureAdmissionCount": 0,
    "reEnrollmentPolicy": "including-reenrollment",
    "teams": {
      "A": {
        "cumulative": 139
      },
      "B": {
        "cumulative": 115
      },
      "C": {
        "cumulative": 87
      },
      "D": {
        "cumulative": 87
      }
    }
  },
  "periodLabel": "2026年度累計",
  "headline": {
    "members": 1090,
    "monthlyDelta": -22,
    "admissionRate": 75.2,
    "admissionPreviousRate": 70.2,
    "admissionYoYDelta": 5,
    "latestEventParticipants": 224
  },
  "comparison": {
    "scoreVersion": "v7-operational-member-denominator",
    "previousAsOf": "2026-12-04",
    "previousAsOfLabel": "2026年12月4日",
    "headline": {
      "members": 1086,
      "monthlyDelta": -26,
      "admissionRate": 74.7,
      "admissionPreviousRate": 70.3,
      "admissionYoYDelta": 4.4,
      "latestEventParticipants": 224
    },
    "teams": [
      {
        "id": "A",
        "rank": 1,
        "members": 342,
        "overall": 73,
        "metrics": {
          "retention": 75,
          "admission": 88,
          "event": 76,
          "growth": 88,
          "family": 30
        },
        "metricEvidence": {
          "version": "metric-evidence-v1",
          "asOf": "2026-12-04",
          "retention": {
            "periods": [
              {
                "key": "m3",
                "label": "3か月",
                "months": 3,
                "weight": 1,
                "sample": 645,
                "retained": 635,
                "exited": 10,
                "rate": 98.4,
                "relativeScore": 62.5,
                "scored": true
              },
              {
                "key": "m6",
                "label": "6か月",
                "months": 6,
                "weight": 2,
                "sample": 602,
                "retained": 571,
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
                "sample": 513,
                "retained": 424,
                "exited": 89,
                "rate": 82.7,
                "relativeScore": 87.5,
                "scored": true
              },
              {
                "key": "y2",
                "label": "2年",
                "months": 24,
                "weight": 4,
                "sample": 433,
                "retained": 253,
                "exited": 180,
                "rate": 58.4,
                "relativeScore": 62.5,
                "scored": true
              },
              {
                "key": "y3",
                "label": "3年",
                "months": 36,
                "weight": 5,
                "sample": 287,
                "retained": 119,
                "exited": 168,
                "rate": 41.5,
                "relativeScore": 75,
                "scored": true
              },
              {
                "key": "y4",
                "label": "4年",
                "months": 48,
                "weight": 6,
                "sample": 174,
                "retained": 53,
                "exited": 121,
                "rate": 30.5,
                "relativeScore": null,
                "scored": false
              },
              {
                "key": "y5",
                "label": "5年",
                "months": 60,
                "weight": 7,
                "sample": 54,
                "retained": 9,
                "exited": 45,
                "rate": 16.7,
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
            "trials": 146,
            "admissions": 129,
            "rate": 88.4,
            "previousRate": 82.7,
            "yoyDelta": 5.7,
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
            "asOf": "2026-12-04",
            "trialPoints": 8,
            "siblingPoints": 10,
            "points": 18,
            "calculatedScore": 30,
            "members": 342,
            "rate": 5.263157894736842,
            "pointScore": 37.5,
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
        "overall": 59,
        "metrics": {
          "retention": 45,
          "admission": 63,
          "event": 78,
          "growth": 63,
          "family": 63
        },
        "metricEvidence": {
          "version": "metric-evidence-v1",
          "asOf": "2026-12-04",
          "retention": {
            "periods": [
              {
                "key": "m3",
                "label": "3か月",
                "months": 3,
                "weight": 1,
                "sample": 517,
                "retained": 510,
                "exited": 7,
                "rate": 98.6,
                "relativeScore": 87.5,
                "scored": true
              },
              {
                "key": "m6",
                "label": "6か月",
                "months": 6,
                "weight": 2,
                "sample": 498,
                "retained": 468,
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
                "sample": 421,
                "retained": 334,
                "exited": 87,
                "rate": 79.3,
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
                "sample": 197,
                "retained": 65,
                "exited": 132,
                "rate": 33,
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
            "previousRate": 84.7,
            "yoyDelta": -8.9,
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
            "asOf": "2026-12-04",
            "trialPoints": 8,
            "siblingPoints": 13,
            "points": 21,
            "calculatedScore": 62.5,
            "members": 315,
            "rate": 6.666666666666667,
            "pointScore": 62.5,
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
        "id": "C",
        "rank": 4,
        "members": 222,
        "overall": 30,
        "metrics": {
          "retention": 15,
          "admission": 38,
          "event": 52,
          "growth": 38,
          "family": 20
        },
        "metricEvidence": {
          "version": "metric-evidence-v1",
          "asOf": "2026-12-04",
          "retention": {
            "periods": [
              {
                "key": "m3",
                "label": "3か月",
                "months": 3,
                "weight": 1,
                "sample": 381,
                "retained": 370,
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
                "sample": 364,
                "retained": 328,
                "exited": 36,
                "rate": 90.1,
                "relativeScore": 12.5,
                "scored": true
              },
              {
                "key": "m12",
                "label": "12か月",
                "months": 12,
                "weight": 3,
                "sample": 304,
                "retained": 219,
                "exited": 85,
                "rate": 72,
                "relativeScore": 12.5,
                "scored": true
              },
              {
                "key": "y2",
                "label": "2年",
                "months": 24,
                "weight": 4,
                "sample": 200,
                "retained": 87,
                "exited": 113,
                "rate": 43.5,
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
            "trials": 113,
            "admissions": 75,
            "rate": 66.4,
            "previousRate": 65.3,
            "yoyDelta": 1,
            "relativeScore": 37.5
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
            "asOf": "2026-12-04",
            "trialPoints": 7,
            "siblingPoints": 7,
            "points": 14,
            "calculatedScore": 20,
            "members": 222,
            "rate": 6.306306306306306,
            "pointScore": 12.5,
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
        "id": "D",
        "rank": 3,
        "members": 207,
        "overall": 42,
        "metrics": {
          "retention": 55,
          "admission": 13,
          "event": 50,
          "growth": 13,
          "family": 88
        },
        "metricEvidence": {
          "version": "metric-evidence-v1",
          "asOf": "2026-12-04",
          "retention": {
            "periods": [
              {
                "key": "m3",
                "label": "3か月",
                "months": 3,
                "weight": 1,
                "sample": 250,
                "retained": 242,
                "exited": 8,
                "rate": 96.8,
                "relativeScore": 12.5,
                "scored": true
              },
              {
                "key": "m6",
                "label": "6か月",
                "months": 6,
                "weight": 2,
                "sample": 235,
                "retained": 217,
                "exited": 18,
                "rate": 92.3,
                "relativeScore": 37.5,
                "scored": true
              },
              {
                "key": "m12",
                "label": "12か月",
                "months": 12,
                "weight": 3,
                "sample": 181,
                "retained": 143,
                "exited": 38,
                "rate": 79,
                "relativeScore": 37.5,
                "scored": true
              },
              {
                "key": "y2",
                "label": "2年",
                "months": 24,
                "weight": 4,
                "sample": 39,
                "retained": 25,
                "exited": 14,
                "rate": 64.1,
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
            "trials": 117,
            "admissions": 75,
            "rate": 64.1,
            "previousRate": 62.4,
            "yoyDelta": 1.7,
            "relativeScore": 12.5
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
            "asOf": "2026-12-04",
            "trialPoints": 19,
            "siblingPoints": 11,
            "points": 30,
            "calculatedScore": 87.5,
            "members": 207,
            "rate": 14.492753623188406,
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
      "asOf": "2026-12-04",
      "definition": "member-master-admission-date-annual-v1",
      "fiscalYear": "2026",
      "futureAdmissionCount": 0,
      "reEnrollmentPolicy": "including-reenrollment",
      "teams": {
        "A": {
          "cumulative": 139
        },
        "B": {
          "cumulative": 115
        },
        "C": {
          "cumulative": 87
        },
        "D": {
          "cumulative": 83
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
      "members": 343,
      "monthlyDelta": -7,
      "overall": 73,
      "status": "算出済",
      "metrics": {
        "retention": 75,
        "admission": 88,
        "event": 76,
        "growth": 88,
        "family": 30
      },
      "benchmark": {
        "retention12mRate": 82.7,
        "retention12mSample": 513,
        "admissionRate": 88.4,
        "admissionPreviousRate": 82.7,
        "admissionYoYDelta": 5.7,
        "eventRate": 21.4,
        "repeatRate": 45.6,
        "referralPoints": 18,
        "referralRate": 5.247813411078718,
        "referralMembers": 343
      },
      "metricEvidence": {
        "version": "metric-evidence-v1",
        "asOf": "2026-12-05",
        "retention": {
          "periods": [
            {
              "key": "m3",
              "label": "3か月",
              "months": 3,
              "weight": 1,
              "sample": 647,
              "retained": 637,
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
              "sample": 602,
              "retained": 571,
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
              "sample": 513,
              "retained": 424,
              "exited": 89,
              "rate": 82.7,
              "relativeScore": 87.5,
              "scored": true
            },
            {
              "key": "y2",
              "label": "2年",
              "months": 24,
              "weight": 4,
              "sample": 433,
              "retained": 253,
              "exited": 180,
              "rate": 58.4,
              "relativeScore": 62.5,
              "scored": true
            },
            {
              "key": "y3",
              "label": "3年",
              "months": 36,
              "weight": 5,
              "sample": 287,
              "retained": 119,
              "exited": 168,
              "rate": 41.5,
              "relativeScore": 75,
              "scored": true
            },
            {
              "key": "y4",
              "label": "4年",
              "months": 48,
              "weight": 6,
              "sample": 175,
              "retained": 54,
              "exited": 121,
              "rate": 30.9,
              "relativeScore": null,
              "scored": false
            },
            {
              "key": "y5",
              "label": "5年",
              "months": 60,
              "weight": 7,
              "sample": 54,
              "retained": 9,
              "exited": 45,
              "rate": 16.7,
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
          "trials": 146,
          "admissions": 129,
          "rate": 88.4,
          "previousRate": 82.7,
          "yoyDelta": 5.7,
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
          "asOf": "2026-12-05",
          "trialPoints": 8,
          "siblingPoints": 10,
          "points": 18,
          "calculatedScore": 30,
          "members": 343,
          "rate": 5.247813411078718,
          "pointScore": 37.5,
          "rateScore": 12.5,
          "weights": {
            "points": 70,
            "rate": 30
          },
          "status": "算出可能",
          "denominatorBasis": "operational-members-at-asof"
        }
      },
      "note": "評価根拠｜【定着力】3か月 637/647人継続・非継続10人（98.5%・相対点62.5）、6か月 571/602人継続・非継続31人（94.9%・相対点87.5）、12か月 424/513人継続・非継続89人（82.7%・相対点87.5）、2年 253/433人継続・非継続180人（58.4%・相対点62.5）、3年 119/287人継続・非継続168人（41.5%・相対点75.0）。対象20人未満、または比較可能チームが1つだけの期間は採点から除外し、期間が長いほど1〜8倍で重く全チームの相対順位を加重した結果75点です。 【年度入会力】146人体験のうち129人入会、年度の体験→入会率88.4%（前年同期間82.7%）。全チームの年度入会率を相対評価して88点です。前年同期間率は説明用で、現在点は今年度入会率の相対位置で決まります。 【イベント力】一般会員対象イベントの平均参加率21.4%と継続参加率45.6%を、参加70%・継続30%で統合して76点です。大会参加者限定練習は除外しています。 【成長力】2大会・順位1,068件を対象に、上位10% 69件、10〜20% 48件、20〜30% 46件、上位30%の子ども86人、加重点349点。全チームの相対評価で88点です。 【紹介力】2026年度の紹介18ポイント（紹介体験8人・兄弟姉妹入会10人）。子ども1人につき1ポイントで、同じ家庭の複数紹介も人数分を加算します。紹介者未入力は0点、判別できた既存会員の兄弟姉妹入会は加点。同じ子の再体験・入会は重複加算しません。紹介率は18pt÷基準日の会員343人＝5.25％。人数相対点37.5×70％＋紹介率相対点12.5×30％で30点です。年度累計と現在会員数の比なので、会員数の変化でも率は変わります。 2026年12月4日の18→18ポイント。"
    },
    {
      "id": "B",
      "rank": 2,
      "members": 315,
      "monthlyDelta": -7,
      "overall": 59,
      "status": "算出済",
      "metrics": {
        "retention": 45,
        "admission": 63,
        "event": 78,
        "growth": 63,
        "family": 63
      },
      "benchmark": {
        "retention12mRate": 79.3,
        "retention12mSample": 421,
        "admissionRate": 75.8,
        "admissionPreviousRate": 84,
        "admissionYoYDelta": -8.2,
        "eventRate": 21.8,
        "repeatRate": 46.9,
        "referralPoints": 21,
        "referralRate": 6.666666666666667,
        "referralMembers": 315
      },
      "metricEvidence": {
        "version": "metric-evidence-v1",
        "asOf": "2026-12-05",
        "retention": {
          "periods": [
            {
              "key": "m3",
              "label": "3か月",
              "months": 3,
              "weight": 1,
              "sample": 517,
              "retained": 510,
              "exited": 7,
              "rate": 98.6,
              "relativeScore": 87.5,
              "scored": true
            },
            {
              "key": "m6",
              "label": "6か月",
              "months": 6,
              "weight": 2,
              "sample": 498,
              "retained": 468,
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
              "sample": 421,
              "retained": 334,
              "exited": 87,
              "rate": 79.3,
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
              "sample": 199,
              "retained": 66,
              "exited": 133,
              "rate": 33.2,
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
          "previousRate": 84,
          "yoyDelta": -8.2,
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
          "asOf": "2026-12-05",
          "trialPoints": 8,
          "siblingPoints": 13,
          "points": 21,
          "calculatedScore": 62.5,
          "members": 315,
          "rate": 6.666666666666667,
          "pointScore": 62.5,
          "rateScore": 62.5,
          "weights": {
            "points": 70,
            "rate": 30
          },
          "status": "算出可能",
          "denominatorBasis": "operational-members-at-asof"
        }
      },
      "note": "評価根拠｜【定着力】3か月 510/517人継続・非継続7人（98.6%・相対点87.5）、6か月 468/498人継続・非継続30人（94.0%・相対点62.5）、12か月 334/421人継続・非継続87人（79.3%・相対点62.5）、2年 189/326人継続・非継続137人（58.0%・相対点37.5）、3年 66/199人継続・非継続133人（33.2%・相対点25.0）。対象20人未満、または比較可能チームが1つだけの期間は採点から除外し、期間が長いほど1〜8倍で重く全チームの相対順位を加重した結果45点です。 【年度入会力】149人体験のうち113人入会、年度の体験→入会率75.8%（前年同期間84.0%）。全チームの年度入会率を相対評価して63点です。前年同期間率は説明用で、現在点は今年度入会率の相対位置で決まります。 【イベント力】一般会員対象イベントの平均参加率21.8%と継続参加率46.9%を、参加70%・継続30%で統合して78点です。大会参加者限定練習は除外しています。 【成長力】2大会・順位1,068件を対象に、上位10% 31件、10〜20% 37件、20〜30% 39件、上位30%の子ども65人、加重点206点。全チームの相対評価で63点です。 【紹介力】2026年度の紹介21ポイント（紹介体験8人・兄弟姉妹入会13人）。子ども1人につき1ポイントで、同じ家庭の複数紹介も人数分を加算します。紹介者未入力は0点、判別できた既存会員の兄弟姉妹入会は加点。同じ子の再体験・入会は重複加算しません。紹介率は21pt÷基準日の会員315人＝6.67％。人数相対点62.5×70％＋紹介率相対点62.5×30％で63点です。年度累計と現在会員数の比なので、会員数の変化でも率は変わります。 2026年12月4日の21→21ポイント。"
    },
    {
      "id": "C",
      "rank": 4,
      "members": 222,
      "monthlyDelta": -6,
      "overall": 25,
      "status": "算出済",
      "metrics": {
        "retention": 15,
        "admission": 13,
        "event": 52,
        "growth": 38,
        "family": 20
      },
      "benchmark": {
        "retention12mRate": 72,
        "retention12mSample": 304,
        "admissionRate": 66.4,
        "admissionPreviousRate": 65.3,
        "admissionYoYDelta": 1,
        "eventRate": 12.4,
        "repeatRate": 38.4,
        "referralPoints": 14,
        "referralRate": 6.306306306306306,
        "referralMembers": 222
      },
      "metricEvidence": {
        "version": "metric-evidence-v1",
        "asOf": "2026-12-05",
        "retention": {
          "periods": [
            {
              "key": "m3",
              "label": "3か月",
              "months": 3,
              "weight": 1,
              "sample": 381,
              "retained": 370,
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
              "sample": 366,
              "retained": 330,
              "exited": 36,
              "rate": 90.2,
              "relativeScore": 12.5,
              "scored": true
            },
            {
              "key": "m12",
              "label": "12か月",
              "months": 12,
              "weight": 3,
              "sample": 304,
              "retained": 219,
              "exited": 85,
              "rate": 72,
              "relativeScore": 12.5,
              "scored": true
            },
            {
              "key": "y2",
              "label": "2年",
              "months": 24,
              "weight": 4,
              "sample": 200,
              "retained": 87,
              "exited": 113,
              "rate": 43.5,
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
          "trials": 113,
          "admissions": 75,
          "rate": 66.4,
          "previousRate": 65.3,
          "yoyDelta": 1,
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
          "asOf": "2026-12-05",
          "trialPoints": 7,
          "siblingPoints": 7,
          "points": 14,
          "calculatedScore": 20,
          "members": 222,
          "rate": 6.306306306306306,
          "pointScore": 12.5,
          "rateScore": 37.5,
          "weights": {
            "points": 70,
            "rate": 30
          },
          "status": "算出可能",
          "denominatorBasis": "operational-members-at-asof"
        }
      },
      "note": "評価根拠｜【定着力】3か月 370/381人継続・非継続11人（97.1%・相対点37.5）、6か月 330/366人継続・非継続36人（90.2%・相対点12.5）、12か月 219/304人継続・非継続85人（72.0%・相対点12.5）、2年 87/200人継続・非継続113人（43.5%・相対点12.5）。対象20人未満、または比較可能チームが1つだけの期間は採点から除外し、期間が長いほど1〜8倍で重く全チームの相対順位を加重した結果15点です。 【年度入会力】113人体験のうち75人入会、年度の体験→入会率66.4%（前年同期間65.3%）。全チームの年度入会率を相対評価して13点です。前年同期間率は説明用で、現在点は今年度入会率の相対位置で決まります。 2026年12月4日38点→13点。実績は75/113人・66.4%→75/113人・66.4%です。 【イベント力】一般会員対象イベントの平均参加率12.4%と継続参加率38.4%を、参加70%・継続30%で統合して52点です。大会参加者限定練習は除外しています。 【成長力】2大会・順位1,068件を対象に、上位10% 12件、10〜20% 14件、20〜30% 20件、上位30%の子ども32人、加重点84点。全チームの相対評価で38点です。 【紹介力】2026年度の紹介14ポイント（紹介体験7人・兄弟姉妹入会7人）。子ども1人につき1ポイントで、同じ家庭の複数紹介も人数分を加算します。紹介者未入力は0点、判別できた既存会員の兄弟姉妹入会は加点。同じ子の再体験・入会は重複加算しません。紹介率は14pt÷基準日の会員222人＝6.31％。人数相対点12.5×70％＋紹介率相対点37.5×30％で20点です。年度累計と現在会員数の比なので、会員数の変化でも率は変わります。 2026年12月4日の14→14ポイント。"
    },
    {
      "id": "D",
      "rank": 3,
      "members": 210,
      "monthlyDelta": -2,
      "overall": 47,
      "status": "算出済",
      "metrics": {
        "retention": 55,
        "admission": 38,
        "event": 50,
        "growth": 13,
        "family": 88
      },
      "benchmark": {
        "retention12mRate": 79,
        "retention12mSample": 181,
        "admissionRate": 66.7,
        "admissionPreviousRate": 62.4,
        "admissionYoYDelta": 4.3,
        "eventRate": 11.9,
        "repeatRate": 37.9,
        "referralPoints": 30,
        "referralRate": 14.285714285714285,
        "referralMembers": 210
      },
      "note": "評価根拠｜【定着力】3か月 242/250人継続・非継続8人（96.8%・相対点12.5）、6か月 217/235人継続・非継続18人（92.3%・相対点37.5）、12か月 143/181人継続・非継続38人（79.0%・相対点37.5）、2年 25/39人継続・非継続14人（64.1%・相対点87.5）。対象20人未満、または比較可能チームが1つだけの期間は採点から除外し、期間が長いほど1〜8倍で重く全チームの相対順位を加重した結果55点です。 【年度入会力】117人体験のうち78人入会、年度の体験→入会率66.7%（前年同期間62.4%）。全チームの年度入会率を相対評価して38点です。前年同期間率は説明用で、現在点は今年度入会率の相対位置で決まります。 2026年12月4日13点→38点。実績は75/117人・64.1%→78/117人・66.7%です。 【イベント力】一般会員対象イベントの平均参加率11.9%と継続参加率37.9%を、参加70%・継続30%で統合して50点です。大会参加者限定練習は除外しています。 【成長力】2大会・順位1,068件を対象に、上位10% 5件、10〜20% 10件、20〜30% 9件、上位30%の子ども19人、加重点44点。全チームの相対評価で13点です。 【紹介力】2026年度の紹介30ポイント（紹介体験19人・兄弟姉妹入会11人）。子ども1人につき1ポイントで、同じ家庭の複数紹介も人数分を加算します。紹介者未入力は0点、判別できた既存会員の兄弟姉妹入会は加点。同じ子の再体験・入会は重複加算しません。紹介率は30pt÷基準日の会員210人＝14.29％。人数相対点87.5×70％＋紹介率相対点87.5×30％で88点です。年度累計と現在会員数の比なので、会員数の変化でも率は変わります。 2026年12月4日の30→30ポイント。\n運用注記｜イベント力は2025年4月のチーム発足後だけを評価しています。",
      "metricEvidence": {
        "version": "metric-evidence-v1",
        "asOf": "2026-12-05",
        "retention": {
          "periods": [
            {
              "key": "m3",
              "label": "3か月",
              "months": 3,
              "weight": 1,
              "sample": 250,
              "retained": 242,
              "exited": 8,
              "rate": 96.8,
              "relativeScore": 12.5,
              "scored": true
            },
            {
              "key": "m6",
              "label": "6か月",
              "months": 6,
              "weight": 2,
              "sample": 235,
              "retained": 217,
              "exited": 18,
              "rate": 92.3,
              "relativeScore": 37.5,
              "scored": true
            },
            {
              "key": "m12",
              "label": "12か月",
              "months": 12,
              "weight": 3,
              "sample": 181,
              "retained": 143,
              "exited": 38,
              "rate": 79,
              "relativeScore": 37.5,
              "scored": true
            },
            {
              "key": "y2",
              "label": "2年",
              "months": 24,
              "weight": 4,
              "sample": 39,
              "retained": 25,
              "exited": 14,
              "rate": 64.1,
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
          "trials": 117,
          "admissions": 78,
          "rate": 66.7,
          "previousRate": 62.4,
          "yoyDelta": 4.3,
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
          "asOf": "2026-12-05",
          "trialPoints": 19,
          "siblingPoints": 11,
          "points": 30,
          "calculatedScore": 87.5,
          "members": 210,
          "rate": 14.285714285714285,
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
    "asOf": "2026-12-05",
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
        2,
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
        0,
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
      6,
      null,
      null,
      null
    ]
  },
  "withdrawalHistory": {
    "definition": "member-retirement-explicit-stop-detected-v1",
    "asOf": "2026-12-05",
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
            "explicit": 5,
            "stopped": 0,
            "detected": 0,
            "count": 5,
            "cohortCount": 5,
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
    "asOf": "2026-12-05",
    "fiscalYear": "2026",
    "teams": {
      "A": {
        "trials": 146,
        "admissions": 129,
        "previousTrials": 75,
        "previousAdmissions": 62
      },
      "B": {
        "trials": 149,
        "admissions": 113,
        "previousTrials": 100,
        "previousAdmissions": 84
      },
      "C": {
        "trials": 113,
        "admissions": 75,
        "previousTrials": 124,
        "previousAdmissions": 81
      },
      "D": {
        "trials": 117,
        "admissions": 78,
        "previousTrials": 218,
        "previousAdmissions": 136
      }
    }
  },
  "retentionAvailability": {
    "definition": "historical-retained-forward-confirmed-v2",
    "asOf": "2026-12-05",
    "teams": {
      "A": {
        "confirmedWithdrawals": 14,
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
    "asOf": "2026-12-05",
    "status": "ok",
    "overall": {
      "members": 1090,
      "grade": {
        "preschool": 0,
        "k1": 7,
        "k2": 47,
        "k3": 54,
        "p1": 148,
        "p2": 183,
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
        "male": 474,
        "female": 614,
        "other": 0,
        "unknown": 2
      },
      "tenure": {
        "lt3": 105,
        "m3to6": 88,
        "m6to12": 248,
        "y1to2": 277,
        "y2to3": 235,
        "y3to5": 128,
        "y5plus": 8,
        "unknown": 1
      },
      "age": {
        "lt5": 17,
        "a5to6": 137,
        "a7to9": 507,
        "a10to12": 383,
        "a13to15": 44,
        "a16plus": 1,
        "unknown": 1
      },
      "status": {
        "active": 1058,
        "paused": 20,
        "scheduled": 11,
        "unknown": 1
      },
      "entryYear": {
        "2021": 11,
        "2022": 31,
        "2023": 115,
        "2024": 243,
        "2025": 306,
        "2026": 383,
        "unknown": 1
      },
      "summary": {
        "knownTenure": 1089,
        "tenureMonthsTotal": 19799,
        "meanTenureMonths": 18.2,
        "medianTenureMonths": 16
      }
    },
    "teams": {
      "A": {
        "members": 343,
        "grade": {
          "preschool": 0,
          "k1": 4,
          "k2": 17,
          "k3": 10,
          "p1": 51,
          "p2": 50,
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
          "male": 159,
          "female": 184,
          "other": 0,
          "unknown": 0
        },
        "tenure": {
          "lt3": 30,
          "m3to6": 42,
          "m6to12": 82,
          "y1to2": 48,
          "y2to3": 64,
          "y3to5": 69,
          "y5plus": 8,
          "unknown": 0
        },
        "age": {
          "lt5": 9,
          "a5to6": 36,
          "a7to9": 157,
          "a10to12": 120,
          "a13to15": 20,
          "a16plus": 1,
          "unknown": 0
        },
        "status": {
          "active": 335,
          "paused": 4,
          "scheduled": 4,
          "unknown": 0
        },
        "entryYear": {
          "2021": 11,
          "2022": 31,
          "2023": 44,
          "2024": 61,
          "2025": 68,
          "2026": 128
        },
        "summary": {
          "knownTenure": 343,
          "tenureMonthsTotal": 7204,
          "meanTenureMonths": 21,
          "medianTenureMonths": 16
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
          "lt3": 27,
          "m3to6": 21,
          "m6to12": 69,
          "y1to2": 68,
          "y2to3": 70,
          "y3to5": 59,
          "y5plus": 0,
          "unknown": 1
        },
        "age": {
          "lt5": 5,
          "a5to6": 49,
          "a7to9": 128,
          "a10to12": 123,
          "a13to15": 9,
          "a16plus": 0,
          "unknown": 1
        },
        "status": {
          "active": 314,
          "paused": 0,
          "scheduled": 0,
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
          "tenureMonthsTotal": 6179,
          "meanTenureMonths": 19.7,
          "medianTenureMonths": 17.5
        }
      },
      "C": {
        "members": 222,
        "grade": {
          "preschool": 0,
          "k1": 0,
          "k2": 3,
          "k3": 9,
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
          "male": 107,
          "female": 115,
          "other": 0,
          "unknown": 0
        },
        "tenure": {
          "lt3": 18,
          "m3to6": 11,
          "m6to12": 50,
          "y1to2": 66,
          "y2to3": 77,
          "y3to5": 0,
          "y5plus": 0,
          "unknown": 0
        },
        "age": {
          "lt5": 1,
          "a5to6": 18,
          "a7to9": 114,
          "a10to12": 78,
          "a13to15": 11,
          "a16plus": 0,
          "unknown": 0
        },
        "status": {
          "active": 206,
          "paused": 12,
          "scheduled": 4,
          "unknown": 0
        },
        "entryYear": {
          "2024": 86,
          "2025": 65,
          "2026": 71
        },
        "summary": {
          "knownTenure": 222,
          "tenureMonthsTotal": 3701,
          "meanTenureMonths": 16.7,
          "medianTenureMonths": 16.5
        }
      },
      "D": {
        "members": 210,
        "grade": {
          "preschool": 0,
          "k1": 2,
          "k2": 14,
          "k3": 10,
          "p1": 24,
          "p2": 48,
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
          "female": 137,
          "other": 0,
          "unknown": 1
        },
        "tenure": {
          "lt3": 30,
          "m3to6": 14,
          "m6to12": 47,
          "y1to2": 95,
          "y2to3": 24,
          "y3to5": 0,
          "y5plus": 0,
          "unknown": 0
        },
        "age": {
          "lt5": 2,
          "a5to6": 34,
          "a7to9": 108,
          "a10to12": 62,
          "a13to15": 4,
          "a16plus": 0,
          "unknown": 0
        },
        "status": {
          "active": 203,
          "paused": 4,
          "scheduled": 3,
          "unknown": 0
        },
        "entryYear": {
          "2024": 28,
          "2025": 106,
          "2026": 76
        },
        "summary": {
          "knownTenure": 210,
          "tenureMonthsTotal": 2715,
          "meanTenureMonths": 12.9,
          "medianTenureMonths": 14
        }
      }
    }
  },
  "admissionConversionHistory": {
    "status": "ok",
    "definition": "trial-attendance-fiscal-monthly-v1",
    "asOf": "2026-12-05",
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
          0,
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
          0,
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
          0,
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
          5,
          0,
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
          0,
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
          0,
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
        0,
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
        25,
        0,
        null,
        null,
        null
      ]
    }
  },
  "acquisitionHistory": {
    "definition": "club-discovery-source-v1",
    "status": "ok",
    "asOf": "2026-12-05",
    "since": "2026-11-02",
    "timezone": "Asia/Tokyo",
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
        "flyer": 34,
        "referral": 2,
        "other": 1,
        "unknown": 0,
        "total": 37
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
            "flyer": 0,
            "referral": 0,
            "other": 0,
            "unknown": 0,
            "total": 0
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
            "flyer": 6,
            "referral": 0,
            "other": 0,
            "unknown": 0,
            "total": 6
          }
        }
      }
    ]
  },
  "eTeam": {
    "asOf": "2026-12-05",
    "members": 11,
    "allMembers": 1101,
    "definition": "trial-attendance-fiscal-ytd-v1",
    "annual": {
      "trials": 17,
      "admissions": 12,
      "previousTrials": 0,
      "previousAdmissions": 0
    },
    "memberMonthlyComparison": {
      "asOf": "2026-11-30",
      "members": 9
    },
    "metrics": {
      "definition": "common-team-metrics-v1",
      "asOf": "2026-12-05",
      "admissions": 11,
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
        "trialPoints": 2,
        "siblingPoints": 2,
        "points": 4,
        "members": 11,
        "rate": 36.36363636363637,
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
          "sample": 0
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
        "asOf": "2026-12-05",
        "status": "ok",
        "count": 6
      },
      "admissionHistory": {
        "definition": "member-master-admission-date-monthly-v1",
        "asOf": "2026-12-05",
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
            2,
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
            0,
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
            0,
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
          6,
          null,
          null,
          null
        ]
      },
      "withdrawalHistory": {
        "definition": "member-retirement-explicit-stop-detected-v1",
        "asOf": "2026-12-05",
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
                "explicit": 5,
                "stopped": 0,
                "detected": 0,
                "count": 5,
                "cohortCount": 5,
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
        "asOf": "2026-12-05",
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
              0,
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
              0,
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
              0,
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
              5,
              0,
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
              0,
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
              0,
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
              0,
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
              12,
              0,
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
            0,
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
            37,
            0,
            null,
            null,
            null
          ]
        }
      },
      "memberComposition": {
        "definition": "operational-member-composition-v1",
        "memberDefinition": "operational-person-v1",
        "asOf": "2026-12-05",
        "status": "ok",
        "overall": {
          "members": 1101,
          "grade": {
            "preschool": 0,
            "k1": 8,
            "k2": 47,
            "k3": 55,
            "p1": 150,
            "p2": 186,
            "p3": 173,
            "p4": 175,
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
            "male": 476,
            "female": 623,
            "other": 0,
            "unknown": 2
          },
          "tenure": {
            "lt3": 116,
            "m3to6": 88,
            "m6to12": 248,
            "y1to2": 277,
            "y2to3": 235,
            "y3to5": 128,
            "y5plus": 8,
            "unknown": 1
          },
          "age": {
            "lt5": 18,
            "a5to6": 138,
            "a7to9": 515,
            "a10to12": 384,
            "a13to15": 44,
            "a16plus": 1,
            "unknown": 1
          },
          "status": {
            "active": 1069,
            "paused": 20,
            "scheduled": 11,
            "unknown": 1
          },
          "entryYear": {
            "2021": 11,
            "2022": 31,
            "2023": 115,
            "2024": 243,
            "2025": 306,
            "2026": 394,
            "unknown": 1
          },
          "summary": {
            "knownTenure": 1100,
            "tenureMonthsTotal": 19799,
            "meanTenureMonths": 18,
            "medianTenureMonths": 15
          }
        },
        "teams": {
          "A": {
            "members": 343,
            "grade": {
              "preschool": 0,
              "k1": 4,
              "k2": 17,
              "k3": 10,
              "p1": 51,
              "p2": 50,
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
              "male": 159,
              "female": 184,
              "other": 0,
              "unknown": 0
            },
            "tenure": {
              "lt3": 30,
              "m3to6": 42,
              "m6to12": 82,
              "y1to2": 48,
              "y2to3": 64,
              "y3to5": 69,
              "y5plus": 8,
              "unknown": 0
            },
            "age": {
              "lt5": 9,
              "a5to6": 36,
              "a7to9": 157,
              "a10to12": 120,
              "a13to15": 20,
              "a16plus": 1,
              "unknown": 0
            },
            "status": {
              "active": 335,
              "paused": 4,
              "scheduled": 4,
              "unknown": 0
            },
            "entryYear": {
              "2021": 11,
              "2022": 31,
              "2023": 44,
              "2024": 61,
              "2025": 68,
              "2026": 128
            },
            "summary": {
              "knownTenure": 343,
              "tenureMonthsTotal": 7204,
              "meanTenureMonths": 21,
              "medianTenureMonths": 16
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
              "lt3": 27,
              "m3to6": 21,
              "m6to12": 69,
              "y1to2": 68,
              "y2to3": 70,
              "y3to5": 59,
              "y5plus": 0,
              "unknown": 1
            },
            "age": {
              "lt5": 5,
              "a5to6": 49,
              "a7to9": 128,
              "a10to12": 123,
              "a13to15": 9,
              "a16plus": 0,
              "unknown": 1
            },
            "status": {
              "active": 314,
              "paused": 0,
              "scheduled": 0,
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
              "tenureMonthsTotal": 6179,
              "meanTenureMonths": 19.7,
              "medianTenureMonths": 17.5
            }
          },
          "C": {
            "members": 222,
            "grade": {
              "preschool": 0,
              "k1": 0,
              "k2": 3,
              "k3": 9,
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
              "male": 107,
              "female": 115,
              "other": 0,
              "unknown": 0
            },
            "tenure": {
              "lt3": 18,
              "m3to6": 11,
              "m6to12": 50,
              "y1to2": 66,
              "y2to3": 77,
              "y3to5": 0,
              "y5plus": 0,
              "unknown": 0
            },
            "age": {
              "lt5": 1,
              "a5to6": 18,
              "a7to9": 114,
              "a10to12": 78,
              "a13to15": 11,
              "a16plus": 0,
              "unknown": 0
            },
            "status": {
              "active": 206,
              "paused": 12,
              "scheduled": 4,
              "unknown": 0
            },
            "entryYear": {
              "2024": 86,
              "2025": 65,
              "2026": 71
            },
            "summary": {
              "knownTenure": 222,
              "tenureMonthsTotal": 3701,
              "meanTenureMonths": 16.7,
              "medianTenureMonths": 16.5
            }
          },
          "D": {
            "members": 210,
            "grade": {
              "preschool": 0,
              "k1": 2,
              "k2": 14,
              "k3": 10,
              "p1": 24,
              "p2": 48,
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
              "female": 137,
              "other": 0,
              "unknown": 1
            },
            "tenure": {
              "lt3": 30,
              "m3to6": 14,
              "m6to12": 47,
              "y1to2": 95,
              "y2to3": 24,
              "y3to5": 0,
              "y5plus": 0,
              "unknown": 0
            },
            "age": {
              "lt5": 2,
              "a5to6": 34,
              "a7to9": 108,
              "a10to12": 62,
              "a13to15": 4,
              "a16plus": 0,
              "unknown": 0
            },
            "status": {
              "active": 203,
              "paused": 4,
              "scheduled": 3,
              "unknown": 0
            },
            "entryYear": {
              "2024": 28,
              "2025": 106,
              "2026": 76
            },
            "summary": {
              "knownTenure": 210,
              "tenureMonthsTotal": 2715,
              "meanTenureMonths": 12.9,
              "medianTenureMonths": 14
            }
          },
          "E": {
            "members": 11,
            "grade": {
              "preschool": 0,
              "k1": 1,
              "k2": 0,
              "k3": 1,
              "p1": 2,
              "p2": 3,
              "p3": 2,
              "p4": 2,
              "p5": 0,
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
              "male": 2,
              "female": 9,
              "other": 0,
              "unknown": 0
            },
            "tenure": {
              "lt3": 11,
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
              "a5to6": 1,
              "a7to9": 8,
              "a10to12": 1,
              "a13to15": 0,
              "a16plus": 0,
              "unknown": 0
            },
            "status": {
              "active": 11,
              "paused": 0,
              "scheduled": 0,
              "unknown": 0
            },
            "entryYear": {
              "2026": 11
            },
            "summary": {
              "knownTenure": 11,
              "tenureMonthsTotal": 0,
              "meanTenureMonths": 0,
              "medianTenureMonths": 0
            }
          }
        }
      }
    },
    "previous": {
      "asOf": "2026-12-04",
      "team": {
        "id": "E",
        "members": 11,
        "monthlyDelta": 2,
        "rank": null,
        "overall": 0,
        "status": "算出済",
        "metrics": {
          "retention": null,
          "admission": 64.70588235294117,
          "growth": 0,
          "event": null,
          "family": 36.36363636363637
        },
        "benchmark": {
          "retention12mRate": null,
          "retention12mSample": 0,
          "admissionRate": 64.70588235294117,
          "admissionPreviousRate": null,
          "admissionYoYDelta": null,
          "eventRate": null,
          "repeatRate": null,
          "referralPoints": 4,
          "referralRate": 36.36363636363637,
          "referralMembers": 11
        },
        "metricEvidence": {
          "version": "metric-evidence-v1",
          "asOf": "2026-12-04",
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
            "trials": 17,
            "admissions": 11,
            "previousTrials": 0,
            "previousAdmissions": 0,
            "rate": 64.70588235294117,
            "previousRate": null,
            "relativeScore": 64.70588235294117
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
            "trialPoints": 2,
            "siblingPoints": 2,
            "points": 4,
            "members": 11,
            "rate": 36.36363636363637,
            "weights": {
              "points": 70,
              "rate": 30
            },
            "denominatorBasis": "operational-members-at-asof",
            "fiscalYear": "2026",
            "asOf": "2026-12-04"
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
      "admissions": 11
    }
  }
});
