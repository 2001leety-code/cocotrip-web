with open('/mnt/okcomputer/output/app/src/i18n/index.ts', 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace('해욘대', '해욘대')

with open('/mnt/okcomputer/output/app/src/i18n/index.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print("Done!")
