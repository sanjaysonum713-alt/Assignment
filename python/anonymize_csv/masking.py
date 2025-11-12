import csv
import hashlib
import re



def sha256_hex(value: str) -> str:
    return hashlib.sha256(value.encode('utf-8')).hexdigest()

def mask_phone(phone: str) -> str:
    
   
    digits = re.sub(r'\D', '', phone)
    if len(digits) <= 4:
        return digits
    masked = 'X' * (len(digits) - 4) + digits[-4:]
    return masked

def anonymize_csv(input_path: str, output_path: str):
    
    with open(input_path, newline='', encoding='utf-8') as infile, \
         open(output_path, 'w', newline='', encoding='utf-8') as outfile:

        reader = csv.DictReader(infile)
        fieldnames = ['name', 'email_sha256', 'phone_masked', 'city']
        writer = csv.DictWriter(outfile, fieldnames=fieldnames)
        writer.writeheader()

        for row in reader:
            email = row.get('email', '')
            phone = row.get('phone', '')
            name = row.get('name', '')
            city = row.get('city', '')

            email_hash = sha256_hex(email)
            phone_masked = mask_phone(phone)

            writer.writerow({
                'name': name,
                'email_sha256': email_hash,
                'phone_masked': phone_masked,
                'city': city
            })

    print(f"Anonymized CSV written successfully to: {output_path}")



if __name__ == "__main__":
    input_csv = "users.csv"
    output_csv = "users_anonymized.csv"

    anonymize_csv(input_csv, output_csv)
