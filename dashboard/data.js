window.MEMORY = {
  "generated": "2026-08-23T22:58:44Z",
  "runtime_seconds": 0.0,
  "n_statements": 11,
  "stores": {
    "naive": {
      "accuracy": 0.5238,
      "updated_accuracy": 0.0,
      "n_queries": 42,
      "n_updated": 20,
      "stale_examples": [
        {
          "query": "What is the user's current city?",
          "returned": "Chicago",
          "truth": "Boston"
        },
        {
          "query": "What is the user's current city?",
          "returned": "Chicago",
          "truth": "Boston"
        },
        {
          "query": "What is the user's current city?",
          "returned": "Chicago",
          "truth": "Boston"
        },
        {
          "query": "What is the user's current job?",
          "returned": "teacher",
          "truth": "software engineer"
        },
        {
          "query": "What is the user's current city?",
          "returned": "Chicago",
          "truth": "Boston"
        },
        {
          "query": "What is the user's current job?",
          "returned": "teacher",
          "truth": "software engineer"
        },
        {
          "query": "What is the user's current city?",
          "returned": "Chicago",
          "truth": "Boston"
        },
        {
          "query": "What is the user's current job?",
          "returned": "teacher",
          "truth": "software engineer"
        }
      ],
      "per_query": [
        {
          "slot": "city",
          "after": 1,
          "updated": false,
          "answer": "Chicago",
          "truth": "Chicago",
          "correct": true
        },
        {
          "slot": "city",
          "after": 2,
          "updated": false,
          "answer": "Chicago",
          "truth": "Chicago",
          "correct": true
        },
        {
          "slot": "job",
          "after": 2,
          "updated": false,
          "answer": "teacher",
          "truth": "teacher",
          "correct": true
        },
        {
          "slot": "city",
          "after": 3,
          "updated": false,
          "answer": "Chicago",
          "truth": "Chicago",
          "correct": true
        },
        {
          "slot": "job",
          "after": 3,
          "updated": false,
          "answer": "teacher",
          "truth": "teacher",
          "correct": true
        },
        {
          "slot": "pet",
          "after": 3,
          "updated": false,
          "answer": "a cat named Milo",
          "truth": "a cat named Milo",
          "correct": true
        },
        {
          "slot": "city",
          "after": 4,
          "updated": true,
          "answer": "Chicago",
          "truth": "Boston",
          "correct": false
        },
        {
          "slot": "job",
          "after": 4,
          "updated": false,
          "answer": "teacher",
          "truth": "teacher",
          "correct": true
        },
        {
          "slot": "pet",
          "after": 4,
          "updated": false,
          "answer": "a cat named Milo",
          "truth": "a cat named Milo",
          "correct": true
        },
        {
          "slot": "city",
          "after": 5,
          "updated": true,
          "answer": "Chicago",
          "truth": "Boston",
          "correct": false
        },
        {
          "slot": "job",
          "after": 5,
          "updated": false,
          "answer": "teacher",
          "truth": "teacher",
          "correct": true
        },
        {
          "slot": "pet",
          "after": 5,
          "updated": false,
          "answer": "a cat named Milo",
          "truth": "a cat named Milo",
          "correct": true
        },
        {
          "slot": "phone",
          "after": 5,
          "updated": false,
          "answer": "555-0101",
          "truth": "555-0101",
          "correct": true
        },
        {
          "slot": "city",
          "after": 6,
          "updated": true,
          "answer": "Chicago",
          "truth": "Boston",
          "correct": false
        },
        {
          "slot": "job",
          "after": 6,
          "updated": true,
          "answer": "teacher",
          "truth": "software engineer",
          "correct": false
        },
        {
          "slot": "pet",
          "after": 6,
          "updated": false,
          "answer": "a cat named Milo",
          "truth": "a cat named Milo",
          "correct": true
        },
        {
          "slot": "phone",
          "after": 6,
          "updated": false,
          "answer": "555-0101",
          "truth": "555-0101",
          "correct": true
        },
        {
          "slot": "city",
          "after": 7,
          "updated": true,
          "answer": "Chicago",
          "truth": "Boston",
          "correct": false
        },
        {
          "slot": "hobby",
          "after": 7,
          "updated": false,
          "answer": "rock climbing",
          "truth": "rock climbing",
          "correct": true
        },
        {
          "slot": "job",
          "after": 7,
          "updated": true,
          "answer": "teacher",
          "truth": "software engineer",
          "correct": false
        },
        {
          "slot": "pet",
          "after": 7,
          "updated": false,
          "answer": "a cat named Milo",
          "truth": "a cat named Milo",
          "correct": true
        },
        {
          "slot": "phone",
          "after": 7,
          "updated": false,
          "answer": "555-0101",
          "truth": "555-0101",
          "correct": true
        },
        {
          "slot": "city",
          "after": 8,
          "updated": true,
          "answer": "Chicago",
          "truth": "Boston",
          "correct": false
        },
        {
          "slot": "hobby",
          "after": 8,
          "updated": false,
          "answer": "rock climbing",
          "truth": "rock climbing",
          "correct": true
        },
        {
          "slot": "job",
          "after": 8,
          "updated": true,
          "answer": "teacher",
          "truth": "software engineer",
          "correct": false
        },
        {
          "slot": "pet",
          "after": 8,
          "updated": false,
          "answer": "a cat named Milo",
          "truth": "a cat named Milo",
          "correct": true
        },
        {
          "slot": "phone",
          "after": 8,
          "updated": true,
          "answer": "555-0101",
          "truth": "555-0199",
          "correct": false
        },
        {
          "slot": "city",
          "after": 9,
          "updated": true,
          "answer": "Chicago",
          "truth": "Seattle",
          "correct": false
        },
        {
          "slot": "hobby",
          "after": 9,
          "updated": false,
          "answer": "rock climbing",
          "truth": "rock climbing",
          "correct": true
        },
        {
          "slot": "job",
          "after": 9,
          "updated": true,
          "answer": "teacher",
          "truth": "software engineer",
          "correct": false
        },
        {
          "slot": "pet",
          "after": 9,
          "updated": false,
          "answer": "a cat named Milo",
          "truth": "a cat named Milo",
          "correct": true
        },
        {
          "slot": "phone",
          "after": 9,
          "updated": true,
          "answer": "555-0101",
          "truth": "555-0199",
          "correct": false
        },
        {
          "slot": "city",
          "after": 10,
          "updated": true,
          "answer": "Chicago",
          "truth": "Seattle",
          "correct": false
        },
        {
          "slot": "hobby",
          "after": 10,
          "updated": false,
          "answer": "rock climbing",
          "truth": "rock climbing",
          "correct": true
        },
        {
          "slot": "job",
          "after": 10,
          "updated": true,
          "answer": "teacher",
          "truth": "software engineer",
          "correct": false
        },
        {
          "slot": "pet",
          "after": 10,
          "updated": true,
          "answer": "a cat named Milo",
          "truth": "a dog named Rex",
          "correct": false
        },
        {
          "slot": "phone",
          "after": 10,
          "updated": true,
          "answer": "555-0101",
          "truth": "555-0199",
          "correct": false
        },
        {
          "slot": "city",
          "after": 11,
          "updated": true,
          "answer": "Chicago",
          "truth": "Seattle",
          "correct": false
        },
        {
          "slot": "hobby",
          "after": 11,
          "updated": false,
          "answer": "rock climbing",
          "truth": "rock climbing",
          "correct": true
        },
        {
          "slot": "job",
          "after": 11,
          "updated": true,
          "answer": "teacher",
          "truth": "engineering manager",
          "correct": false
        },
        {
          "slot": "pet",
          "after": 11,
          "updated": true,
          "answer": "a cat named Milo",
          "truth": "a dog named Rex",
          "correct": false
        },
        {
          "slot": "phone",
          "after": 11,
          "updated": true,
          "answer": "555-0101",
          "truth": "555-0199",
          "correct": false
        }
      ]
    },
    "forgetful": {
      "accuracy": 1.0,
      "updated_accuracy": 1.0,
      "n_queries": 42,
      "n_updated": 20,
      "stale_examples": [],
      "per_query": [
        {
          "slot": "city",
          "after": 1,
          "updated": false,
          "answer": "Chicago",
          "truth": "Chicago",
          "correct": true
        },
        {
          "slot": "city",
          "after": 2,
          "updated": false,
          "answer": "Chicago",
          "truth": "Chicago",
          "correct": true
        },
        {
          "slot": "job",
          "after": 2,
          "updated": false,
          "answer": "teacher",
          "truth": "teacher",
          "correct": true
        },
        {
          "slot": "city",
          "after": 3,
          "updated": false,
          "answer": "Chicago",
          "truth": "Chicago",
          "correct": true
        },
        {
          "slot": "job",
          "after": 3,
          "updated": false,
          "answer": "teacher",
          "truth": "teacher",
          "correct": true
        },
        {
          "slot": "pet",
          "after": 3,
          "updated": false,
          "answer": "a cat named Milo",
          "truth": "a cat named Milo",
          "correct": true
        },
        {
          "slot": "city",
          "after": 4,
          "updated": true,
          "answer": "Boston",
          "truth": "Boston",
          "correct": true
        },
        {
          "slot": "job",
          "after": 4,
          "updated": false,
          "answer": "teacher",
          "truth": "teacher",
          "correct": true
        },
        {
          "slot": "pet",
          "after": 4,
          "updated": false,
          "answer": "a cat named Milo",
          "truth": "a cat named Milo",
          "correct": true
        },
        {
          "slot": "city",
          "after": 5,
          "updated": true,
          "answer": "Boston",
          "truth": "Boston",
          "correct": true
        },
        {
          "slot": "job",
          "after": 5,
          "updated": false,
          "answer": "teacher",
          "truth": "teacher",
          "correct": true
        },
        {
          "slot": "pet",
          "after": 5,
          "updated": false,
          "answer": "a cat named Milo",
          "truth": "a cat named Milo",
          "correct": true
        },
        {
          "slot": "phone",
          "after": 5,
          "updated": false,
          "answer": "555-0101",
          "truth": "555-0101",
          "correct": true
        },
        {
          "slot": "city",
          "after": 6,
          "updated": true,
          "answer": "Boston",
          "truth": "Boston",
          "correct": true
        },
        {
          "slot": "job",
          "after": 6,
          "updated": true,
          "answer": "software engineer",
          "truth": "software engineer",
          "correct": true
        },
        {
          "slot": "pet",
          "after": 6,
          "updated": false,
          "answer": "a cat named Milo",
          "truth": "a cat named Milo",
          "correct": true
        },
        {
          "slot": "phone",
          "after": 6,
          "updated": false,
          "answer": "555-0101",
          "truth": "555-0101",
          "correct": true
        },
        {
          "slot": "city",
          "after": 7,
          "updated": true,
          "answer": "Boston",
          "truth": "Boston",
          "correct": true
        },
        {
          "slot": "hobby",
          "after": 7,
          "updated": false,
          "answer": "rock climbing",
          "truth": "rock climbing",
          "correct": true
        },
        {
          "slot": "job",
          "after": 7,
          "updated": true,
          "answer": "software engineer",
          "truth": "software engineer",
          "correct": true
        },
        {
          "slot": "pet",
          "after": 7,
          "updated": false,
          "answer": "a cat named Milo",
          "truth": "a cat named Milo",
          "correct": true
        },
        {
          "slot": "phone",
          "after": 7,
          "updated": false,
          "answer": "555-0101",
          "truth": "555-0101",
          "correct": true
        },
        {
          "slot": "city",
          "after": 8,
          "updated": true,
          "answer": "Boston",
          "truth": "Boston",
          "correct": true
        },
        {
          "slot": "hobby",
          "after": 8,
          "updated": false,
          "answer": "rock climbing",
          "truth": "rock climbing",
          "correct": true
        },
        {
          "slot": "job",
          "after": 8,
          "updated": true,
          "answer": "software engineer",
          "truth": "software engineer",
          "correct": true
        },
        {
          "slot": "pet",
          "after": 8,
          "updated": false,
          "answer": "a cat named Milo",
          "truth": "a cat named Milo",
          "correct": true
        },
        {
          "slot": "phone",
          "after": 8,
          "updated": true,
          "answer": "555-0199",
          "truth": "555-0199",
          "correct": true
        },
        {
          "slot": "city",
          "after": 9,
          "updated": true,
          "answer": "Seattle",
          "truth": "Seattle",
          "correct": true
        },
        {
          "slot": "hobby",
          "after": 9,
          "updated": false,
          "answer": "rock climbing",
          "truth": "rock climbing",
          "correct": true
        },
        {
          "slot": "job",
          "after": 9,
          "updated": true,
          "answer": "software engineer",
          "truth": "software engineer",
          "correct": true
        },
        {
          "slot": "pet",
          "after": 9,
          "updated": false,
          "answer": "a cat named Milo",
          "truth": "a cat named Milo",
          "correct": true
        },
        {
          "slot": "phone",
          "after": 9,
          "updated": true,
          "answer": "555-0199",
          "truth": "555-0199",
          "correct": true
        },
        {
          "slot": "city",
          "after": 10,
          "updated": true,
          "answer": "Seattle",
          "truth": "Seattle",
          "correct": true
        },
        {
          "slot": "hobby",
          "after": 10,
          "updated": false,
          "answer": "rock climbing",
          "truth": "rock climbing",
          "correct": true
        },
        {
          "slot": "job",
          "after": 10,
          "updated": true,
          "answer": "software engineer",
          "truth": "software engineer",
          "correct": true
        },
        {
          "slot": "pet",
          "after": 10,
          "updated": true,
          "answer": "a dog named Rex",
          "truth": "a dog named Rex",
          "correct": true
        },
        {
          "slot": "phone",
          "after": 10,
          "updated": true,
          "answer": "555-0199",
          "truth": "555-0199",
          "correct": true
        },
        {
          "slot": "city",
          "after": 11,
          "updated": true,
          "answer": "Seattle",
          "truth": "Seattle",
          "correct": true
        },
        {
          "slot": "hobby",
          "after": 11,
          "updated": false,
          "answer": "rock climbing",
          "truth": "rock climbing",
          "correct": true
        },
        {
          "slot": "job",
          "after": 11,
          "updated": true,
          "answer": "engineering manager",
          "truth": "engineering manager",
          "correct": true
        },
        {
          "slot": "pet",
          "after": 11,
          "updated": true,
          "answer": "a dog named Rex",
          "truth": "a dog named Rex",
          "correct": true
        },
        {
          "slot": "phone",
          "after": 11,
          "updated": true,
          "answer": "555-0199",
          "truth": "555-0199",
          "correct": true
        }
      ]
    }
  },
  "updated_gain": 1.0
};
