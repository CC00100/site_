---
title: Hello World
date: 2026-12-21
description: 第一篇文章，順便示範 Markdown 怎麼寫。
tags: [misc]
---

這是第一篇文章。之後要新增文章，就在 `src/content/blog/` 裡新增一個 `.md` 檔，最上面照這篇的格式寫 `title`、`date`。

## 程式碼

```python
from pwn import *

r = remote('chal.example.com', 1337)
r.sendline(b'A' * 0x28 + p64(0xdeadbeef))
r.interactive()
```

## 其他語法

- 清單
- **粗體**、*斜體*、`inline code`
- [連結](https://github.com/cc00100)

> 引用

不想公開的草稿，在最上面加 `draft: true` 就不會出現在網站上。
