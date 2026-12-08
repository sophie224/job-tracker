---
name: review
description: Use when I ask to review, check, or clean up code before committing.
---

Review the changed files and check:

**Security**
- [ ] No secret/service_role key in frontend code
- [ ] `.env` is in `.gitignore`
- [ ] New tables have RLS + policy

**Supabase**
- [ ] Every query checks `error`
- [ ] Supabase calls are in hooks, not page components

**React**
- [ ] `key` prop on list items
- [ ] useEffect dependencies are correct
- [ ] Loading / error / empty states exist
- [ ] No unused imports, variables, or console.logs

**Code quality**
- [ ] Components under ~150 lines
- [ ] Clear names

Give results as: ✅ OK / ⚠️ Should fix / ❌ Must fix — with the line and a short fix.
Explain WHY each issue matters (I'm learning).
