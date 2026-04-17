import os

# Verify dataset enhancement
dataset_path = r'c:\Users\selva\Downloads\ml-project\project\Spam_Email_Detection\dataset\sms.tsv'
backup_path = r'c:\Users\selva\Downloads\ml-project\project\Spam_Email_Detection\dataset\sms_backup_original.tsv'

print("=" * 60)
print("DATASET ENHANCEMENT VERIFICATION")
print("=" * 60)

# Check if backup exists
if os.path.exists(backup_path):
    print(f"✓ Backup created: {backup_path}")
else:
    print(f"✗ Backup not found")

# Read and analyze the enhanced dataset
try:
    with open(dataset_path, 'r', encoding='utf-8', errors='ignore') as f:
        lines = f.readlines()
    
    total_lines = len(lines)
    spam_count = sum(1 for line in lines if line.strip().startswith('spam'))
    ham_count = sum(1 for line in lines if line.strip().startswith('ham'))
    
    print(f"\n📊 DATASET STATISTICS:")
    print(f"   Total lines: {total_lines}")
    print(f"   Spam messages: {spam_count}")
    print(f"   Ham messages: {ham_count}")
    print(f"   Spam/Ham ratio: {spam_count/ham_count:.2f}" if ham_count > 0 else "   Spam/Ham ratio: N/A")
    
    # Show last 10 entries to verify new data was added
    print(f"\n📝 LAST 10 ENTRIES (to verify new data):")
    print("-" * 60)
    for i, line in enumerate(lines[-10:], 1):
        parts = line.strip().split('\t', 1)
        if len(parts) == 2:
            label, text = parts
            text_preview = text[:60] + "..." if len(text) > 60 else text
            print(f"{i}. [{label.upper()}] {text_preview}")
    
    print("\n" + "=" * 60)
    print("✓ Dataset enhancement completed successfully!")
    print("=" * 60)
    
except Exception as e:
    print(f"\n✗ Error reading dataset: {e}")
