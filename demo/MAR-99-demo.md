# MAR-99: Anthropic message threads — before/after payloads

Same 3-turn tool-using conversation (realistic system prompt + 4 tools), captured against a fake server. `anthropic.Provider` only; nothing else in Bit changed for this demo.

## 1. Today (setting off): every request carries the full conversation

### Turn 1 request (1709 bytes)

Headers:
```
anthropic-version: 2023-06-01
x-api-key: k
```

Body:
```json
{
  "cache_control": {
    "ttl": "1h",
    "type": "ephemeral"
  },
  "max_tokens": 128000,
  "messages": [
    {
      "content": [
        {
          "text": "There's a bug in parser.go: the CSV reader panics on empty fields. Find it and fix it.",
          "type": "text"
        }
      ],
      "role": "user"
    }
  ],
  "model": "claude-sonnet-5",
  "stream": true,
  "system": [
    {
      "cache_control": {
        "ttl": "1h",
        "type": "ephemeral"
      },
      "text": "You are Bit, an autonomous coding agent working in a large repository. You read code, run shell commands, edit files precisely and explain your changes clearly. Follow the user's instructions exactly, prefer minimal diffs, and never fabricate file contents you haven't read. The repository root is /home/runner/work/acme/api. Use the Read, Edit, Bash and Grep tools below; never guess at file contents.",
      "type": "text"
    }
  ],
  "tools": [
    {
      "description": "Read a text file from disk, optionally a byte range.",
      "input_schema": {
        "properties": {
          "limit": {
            "type": "integer"
          },
          "offset": {
            "type": "integer"
          },
          "path": {
            "type": "string"
          }
        },
        "required": [
          "path"
        ],
        "type": "object"
      },
      "name": "Read"
    },
    {
      "description": "Replace an exact substring in a file with a new one.",
      "input_schema": {
        "properties": {
          "new": {
            "type": "string"
          },
          "old": {
            "type": "string"
          },
          "path": {
            "type": "string"
          }
        },
        "required": [
          "path",
          "old",
          "new"
        ],
        "type": "object"
      },
      "name": "Edit"
    },
    {
      "description": "Run a shell command in the repository root and return its output.",
      "input_schema": {
        "properties": {
          "command": {
            "type": "string"
          },
          "timeout": {
            "type": "integer"
          }
        },
        "required": [
          "command"
        ],
        "type": "object"
      },
      "name": "Bash"
    },
    {
      "cache_control": {
        "ttl": "1h",
        "type": "ephemeral"
      },
      "description": "Search file contents with a regular expression.",
      "input_schema": {
        "properties": {
          "glob": {
            "type": "string"
          },
          "pattern": {
            "type": "string"
          }
        },
        "required": [
          "pattern"
        ],
        "type": "object"
      },
      "name": "Grep"
    }
  ]
}
```

### Turn 2 request (2148 bytes) — full `system`, `tools`, `messages` again

```json
{
  "cache_control": {
    "ttl": "1h",
    "type": "ephemeral"
  },
  "max_tokens": 128000,
  "messages": [
    {
      "content": [
        {
          "text": "There's a bug in parser.go: the CSV reader panics on empty fields. Find it and fix it.",
          "type": "text"
        }
      ],
      "role": "user"
    },
    {
      "content": [
        {
          "signature": "sig",
          "thinking": "I should look at parser.go first.",
          "type": "thinking"
        },
        {
          "id": "toolu_read_1",
          "input": {
            "path": "parser.go"
          },
          "name": "Read",
          "type": "tool_use"
        }
      ],
      "role": "assistant"
    },
    {
      "content": [
        {
          "content": "func (r *Reader) readField() (string, error) {\n\tfield := r.scan()\n\treturn field, nil // BUG: never checks len(field) == 0\n}",
          "is_error": false,
          "tool_use_id": "toolu_read_1",
          "type": "tool_result"
        }
      ],
      "role": "user"
    }
  ],
  "model": "claude-sonnet-5",
  "stream": true,
  "system": [
    {
      "cache_control": {
        "ttl": "1h",
        "type": "ephemeral"
      },
      "text": "You are Bit, an autonomous coding agent working in a large repository. You read code, run shell commands, edit files precisely and explain your changes clearly. Follow the user's instructions exactly, prefer minimal diffs, and never fabricate file contents you haven't read. The repository root is /home/runner/work/acme/api. Use the Read, Edit, Bash and Grep tools below; never guess at file contents.",
      "type": "text"
    }
  ],
  "tools": [
    {
      "description": "Read a text file from disk, optionally a byte range.",
      "input_schema": {
        "properties": {
          "limit": {
            "type": "integer"
          },
          "offset": {
            "type": "integer"
          },
          "path": {
            "type": "string"
          }
        },
        "required": [
          "path"
        ],
        "type": "object"
      },
      "name": "Read"
    },
    {
      "description": "Replace an exact substring in a file with a new one.",
      "input_schema": {
        "properties": {
          "new": {
            "type": "string"
          },
          "old": {
            "type": "string"
          },
          "path": {
            "type": "string"
          }
        },
        "required": [
          "path",
          "old",
          "new"
        ],
        "type": "object"
      },
      "name": "Edit"
    },
    {
      "description": "Run a shell command in the repository root and return its output.",
      "input_schema": {
        "properties": {
          "command": {
            "type": "string"
          },
          "timeout": {
            "type": "integer"
          }
        },
        "required": [
          "command"
        ],
        "type": "object"
      },
      "name": "Bash"
    },
    {
      "cache_control": {
        "ttl": "1h",
        "type": "ephemeral"
      },
      "description": "Search file contents with a regular expression.",
      "input_schema": {
        "properties": {
          "glob": {
            "type": "string"
          },
          "pattern": {
            "type": "string"
          }
        },
        "required": [
          "pattern"
        ],
        "type": "object"
      },
      "name": "Grep"
    }
  ]
}
```

### Turn 3 request (2627 bytes) — full `system`, `tools`, `messages` again

```json
{
  "cache_control": {
    "ttl": "1h",
    "type": "ephemeral"
  },
  "max_tokens": 128000,
  "messages": [
    {
      "content": [
        {
          "text": "There's a bug in parser.go: the CSV reader panics on empty fields. Find it and fix it.",
          "type": "text"
        }
      ],
      "role": "user"
    },
    {
      "content": [
        {
          "signature": "sig",
          "thinking": "I should look at parser.go first.",
          "type": "thinking"
        },
        {
          "id": "toolu_read_1",
          "input": {
            "path": "parser.go"
          },
          "name": "Read",
          "type": "tool_use"
        }
      ],
      "role": "assistant"
    },
    {
      "content": [
        {
          "content": "func (r *Reader) readField() (string, error) {\n\tfield := r.scan()\n\treturn field, nil // BUG: never checks len(field) == 0\n}",
          "is_error": false,
          "tool_use_id": "toolu_read_1",
          "type": "tool_result"
        }
      ],
      "role": "user"
    },
    {
      "content": [
        {
          "id": "toolu_edit_1",
          "input": {
            "new": "if len(field) == 0 {\n\t\treturn \"\", io.ErrUnexpectedEOF\n\t}\n\treturn field, nil",
            "old": "return field, nil // BUG: never checks len(field) == 0",
            "path": "parser.go"
          },
          "name": "Edit",
          "type": "tool_use"
        }
      ],
      "role": "assistant"
    },
    {
      "content": [
        {
          "content": "ok",
          "is_error": false,
          "tool_use_id": "toolu_edit_1",
          "type": "tool_result"
        }
      ],
      "role": "user"
    },
    {
      "content": [
        {
          "text": "Also add a test for the empty-field case.",
          "type": "text"
        }
      ],
      "role": "user"
    }
  ],
  "model": "claude-sonnet-5",
  "stream": true,
  "system": [
    {
      "cache_control": {
        "ttl": "1h",
        "type": "ephemeral"
      },
      "text": "You are Bit, an autonomous coding agent working in a large repository. You read code, run shell commands, edit files precisely and explain your changes clearly. Follow the user's instructions exactly, prefer minimal diffs, and never fabricate file contents you haven't read. The repository root is /home/runner/work/acme/api. Use the Read, Edit, Bash and Grep tools below; never guess at file contents.",
      "type": "text"
    }
  ],
  "tools": [
    {
      "description": "Read a text file from disk, optionally a byte range.",
      "input_schema": {
        "properties": {
          "limit": {
            "type": "integer"
          },
          "offset": {
            "type": "integer"
          },
          "path": {
            "type": "string"
          }
        },
        "required": [
          "path"
        ],
        "type": "object"
      },
      "name": "Read"
    },
    {
      "description": "Replace an exact substring in a file with a new one.",
      "input_schema": {
        "properties": {
          "new": {
            "type": "string"
          },
          "old": {
            "type": "string"
          },
          "path": {
            "type": "string"
          }
        },
        "required": [
          "path",
          "old",
          "new"
        ],
        "type": "object"
      },
      "name": "Edit"
    },
    {
      "description": "Run a shell command in the repository root and return its output.",
      "input_schema": {
        "properties": {
          "command": {
            "type": "string"
          },
          "timeout": {
            "type": "integer"
          }
        },
        "required": [
          "command"
        ],
        "type": "object"
      },
      "name": "Bash"
    },
    {
      "cache_control": {
        "ttl": "1h",
        "type": "ephemeral"
      },
      "description": "Search file contents with a regular expression.",
      "input_schema": {
        "properties": {
          "glob": {
            "type": "string"
          },
          "pattern": {
            "type": "string"
          }
        },
        "required": [
          "pattern"
        ],
        "type": "object"
      },
      "name": "Grep"
    }
  ]
}
```

## 2. Setting on: turn 1 creates the thread, turns 2 and 3 continue it

### Turn 1 request (1736 bytes) — `thread: {type: create}`, full body, response id `on_1`

Headers:
```
anthropic-beta: message-threads-2026-08-12
anthropic-version: 2023-06-01
x-api-key: k
```

Body:
```json
{
  "cache_control": {
    "ttl": "1h",
    "type": "ephemeral"
  },
  "max_tokens": 128000,
  "messages": [
    {
      "content": [
        {
          "text": "There's a bug in parser.go: the CSV reader panics on empty fields. Find it and fix it.",
          "type": "text"
        }
      ],
      "role": "user"
    }
  ],
  "model": "claude-sonnet-5",
  "stream": true,
  "system": [
    {
      "cache_control": {
        "ttl": "1h",
        "type": "ephemeral"
      },
      "text": "You are Bit, an autonomous coding agent working in a large repository. You read code, run shell commands, edit files precisely and explain your changes clearly. Follow the user's instructions exactly, prefer minimal diffs, and never fabricate file contents you haven't read. The repository root is /home/runner/work/acme/api. Use the Read, Edit, Bash and Grep tools below; never guess at file contents.",
      "type": "text"
    }
  ],
  "thread": {
    "type": "create"
  },
  "tools": [
    {
      "description": "Read a text file from disk, optionally a byte range.",
      "input_schema": {
        "properties": {
          "limit": {
            "type": "integer"
          },
          "offset": {
            "type": "integer"
          },
          "path": {
            "type": "string"
          }
        },
        "required": [
          "path"
        ],
        "type": "object"
      },
      "name": "Read"
    },
    {
      "description": "Replace an exact substring in a file with a new one.",
      "input_schema": {
        "properties": {
          "new": {
            "type": "string"
          },
          "old": {
            "type": "string"
          },
          "path": {
            "type": "string"
          }
        },
        "required": [
          "path",
          "old",
          "new"
        ],
        "type": "object"
      },
      "name": "Edit"
    },
    {
      "description": "Run a shell command in the repository root and return its output.",
      "input_schema": {
        "properties": {
          "command": {
            "type": "string"
          },
          "timeout": {
            "type": "integer"
          }
        },
        "required": [
          "command"
        ],
        "type": "object"
      },
      "name": "Bash"
    },
    {
      "cache_control": {
        "ttl": "1h",
        "type": "ephemeral"
      },
      "description": "Search file contents with a regular expression.",
      "input_schema": {
        "properties": {
          "glob": {
            "type": "string"
          },
          "pattern": {
            "type": "string"
          }
        },
        "required": [
          "pattern"
        ],
        "type": "object"
      },
      "name": "Grep"
    }
  ]
}
```

### Turn 2 request (419 bytes) — `thread: {type: continue, previous_message_id: on_1}`, only the new message, no `system`/`tools`

Headers:
```
anthropic-beta: message-threads-2026-08-12
anthropic-version: 2023-06-01
x-api-key: k
```

Body:
```json
{
  "cache_control": {
    "ttl": "1h",
    "type": "ephemeral"
  },
  "max_tokens": 128000,
  "messages": [
    {
      "content": [
        {
          "content": "func (r *Reader) readField() (string, error) {\n\tfield := r.scan()\n\treturn field, nil // BUG: never checks len(field) == 0\n}",
          "is_error": false,
          "tool_use_id": "toolu_read_1",
          "type": "tool_result"
        }
      ],
      "role": "user"
    }
  ],
  "model": "claude-sonnet-5",
  "stream": true,
  "thread": {
    "previous_message_id": "on_1",
    "type": "continue"
  }
}
```

### Turn 3 request (388 bytes) — continues from `on_2`

Headers:
```
anthropic-beta: message-threads-2026-08-12
anthropic-version: 2023-06-01
x-api-key: k
```

Body:
```json
{
  "cache_control": {
    "ttl": "1h",
    "type": "ephemeral"
  },
  "max_tokens": 128000,
  "messages": [
    {
      "content": [
        {
          "content": "ok",
          "is_error": false,
          "tool_use_id": "toolu_edit_1",
          "type": "tool_result"
        }
      ],
      "role": "user"
    },
    {
      "content": [
        {
          "text": "Also add a test for the empty-field case.",
          "type": "text"
        }
      ],
      "role": "user"
    }
  ],
  "model": "claude-sonnet-5",
  "stream": true,
  "thread": {
    "previous_message_id": "on_2",
    "type": "continue"
  }
}
```

## 3. Fallback: a 404 `thread_not_found` on a continue retries once as a full `create`

### Turn 1 (create, response id `fb_1`, 1736 bytes)

```json
{
  "cache_control": {
    "ttl": "1h",
    "type": "ephemeral"
  },
  "max_tokens": 128000,
  "messages": [
    {
      "content": [
        {
          "text": "There's a bug in parser.go: the CSV reader panics on empty fields. Find it and fix it.",
          "type": "text"
        }
      ],
      "role": "user"
    }
  ],
  "model": "claude-sonnet-5",
  "stream": true,
  "system": [
    {
      "cache_control": {
        "ttl": "1h",
        "type": "ephemeral"
      },
      "text": "You are Bit, an autonomous coding agent working in a large repository. You read code, run shell commands, edit files precisely and explain your changes clearly. Follow the user's instructions exactly, prefer minimal diffs, and never fabricate file contents you haven't read. The repository root is /home/runner/work/acme/api. Use the Read, Edit, Bash and Grep tools below; never guess at file contents.",
      "type": "text"
    }
  ],
  "thread": {
    "type": "create"
  },
  "tools": [
    {
      "description": "Read a text file from disk, optionally a byte range.",
      "input_schema": {
        "properties": {
          "limit": {
            "type": "integer"
          },
          "offset": {
            "type": "integer"
          },
          "path": {
            "type": "string"
          }
        },
        "required": [
          "path"
        ],
        "type": "object"
      },
      "name": "Read"
    },
    {
      "description": "Replace an exact substring in a file with a new one.",
      "input_schema": {
        "properties": {
          "new": {
            "type": "string"
          },
          "old": {
            "type": "string"
          },
          "path": {
            "type": "string"
          }
        },
        "required": [
          "path",
          "old",
          "new"
        ],
        "type": "object"
      },
      "name": "Edit"
    },
    {
      "description": "Run a shell command in the repository root and return its output.",
      "input_schema": {
        "properties": {
          "command": {
            "type": "string"
          },
          "timeout": {
            "type": "integer"
          }
        },
        "required": [
          "command"
        ],
        "type": "object"
      },
      "name": "Bash"
    },
    {
      "cache_control": {
        "ttl": "1h",
        "type": "ephemeral"
      },
      "description": "Search file contents with a regular expression.",
      "input_schema": {
        "properties": {
          "glob": {
            "type": "string"
          },
          "pattern": {
            "type": "string"
          }
        },
        "required": [
          "pattern"
        ],
        "type": "object"
      },
      "name": "Grep"
    }
  ]
}
```

### Continue attempt (419 bytes) — the server returns

```json
{
  "cache_control": {
    "ttl": "1h",
    "type": "ephemeral"
  },
  "max_tokens": 128000,
  "messages": [
    {
      "content": [
        {
          "content": "func (r *Reader) readField() (string, error) {\n\tfield := r.scan()\n\treturn field, nil // BUG: never checks len(field) == 0\n}",
          "is_error": false,
          "tool_use_id": "toolu_read_1",
          "type": "tool_result"
        }
      ],
      "role": "user"
    }
  ],
  "model": "claude-sonnet-5",
  "stream": true,
  "thread": {
    "previous_message_id": "fb_1",
    "type": "continue"
  }
}
```

404:
```json
{
  "error": {
    "details": {
      "error_code": "thread_not_found"
    },
    "message": "thread not found",
    "type": "not_found_error"
  }
}
```

### Retry, exactly once, as a full create (2090 bytes) — the turn succeeds

```json
{
  "cache_control": {
    "ttl": "1h",
    "type": "ephemeral"
  },
  "max_tokens": 128000,
  "messages": [
    {
      "content": [
        {
          "text": "There's a bug in parser.go: the CSV reader panics on empty fields. Find it and fix it.",
          "type": "text"
        }
      ],
      "role": "user"
    },
    {
      "content": [
        {
          "id": "toolu_read_1",
          "input": {
            "path": "parser.go"
          },
          "name": "Read",
          "type": "tool_use"
        }
      ],
      "role": "assistant"
    },
    {
      "content": [
        {
          "content": "func (r *Reader) readField() (string, error) {\n\tfield := r.scan()\n\treturn field, nil // BUG: never checks len(field) == 0\n}",
          "is_error": false,
          "tool_use_id": "toolu_read_1",
          "type": "tool_result"
        }
      ],
      "role": "user"
    }
  ],
  "model": "claude-sonnet-5",
  "stream": true,
  "system": [
    {
      "cache_control": {
        "ttl": "1h",
        "type": "ephemeral"
      },
      "text": "You are Bit, an autonomous coding agent working in a large repository. You read code, run shell commands, edit files precisely and explain your changes clearly. Follow the user's instructions exactly, prefer minimal diffs, and never fabricate file contents you haven't read. The repository root is /home/runner/work/acme/api. Use the Read, Edit, Bash and Grep tools below; never guess at file contents.",
      "type": "text"
    }
  ],
  "thread": {
    "type": "create"
  },
  "tools": [
    {
      "description": "Read a text file from disk, optionally a byte range.",
      "input_schema": {
        "properties": {
          "limit": {
            "type": "integer"
          },
          "offset": {
            "type": "integer"
          },
          "path": {
            "type": "string"
          }
        },
        "required": [
          "path"
        ],
        "type": "object"
      },
      "name": "Read"
    },
    {
      "description": "Replace an exact substring in a file with a new one.",
      "input_schema": {
        "properties": {
          "new": {
            "type": "string"
          },
          "old": {
            "type": "string"
          },
          "path": {
            "type": "string"
          }
        },
        "required": [
          "path",
          "old",
          "new"
        ],
        "type": "object"
      },
      "name": "Edit"
    },
    {
      "description": "Run a shell command in the repository root and return its output.",
      "input_schema": {
        "properties": {
          "command": {
            "type": "string"
          },
          "timeout": {
            "type": "integer"
          }
        },
        "required": [
          "command"
        ],
        "type": "object"
      },
      "name": "Bash"
    },
    {
      "cache_control": {
        "ttl": "1h",
        "type": "ephemeral"
      },
      "description": "Search file contents with a regular expression.",
      "input_schema": {
        "properties": {
          "glob": {
            "type": "string"
          },
          "pattern": {
            "type": "string"
          }
        },
        "required": [
          "pattern"
        ],
        "type": "object"
      },
      "name": "Grep"
    }
  ]
}
```

## Size summary

| Turn | Off (today) | On (threads) | Saved |
|---|---|---|---|
| 1 | 1709 B | 1736 B | -27 B (create carries the same full body; a tiny `thread` key is added) |
| 2 | 2148 B | 419 B | 1729 B (80% smaller) |
| 3 | 2627 B | 388 B | 2239 B (85% smaller) |

By turn 3, cumulative request bytes: off = 6484 B, on = 2543 B (61% less sent over the 3 turns).

This demo's tool results are short; real conversations (full file reads, command output, long tool chains) make turn 2/3 off-bodies far larger while the on-bodies stay the size of just the new message, so the gap widens with session length.
