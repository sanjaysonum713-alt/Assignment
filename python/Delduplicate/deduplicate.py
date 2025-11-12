
# TASK 3 
# Remove Duplicate Emails  


def remove_duplicates_from_file(input_path, output_path):
    
    seen = set()
    total_lines = 0
    unique_count = 0

    with open(input_path, "r", encoding="utf-8") as infile, \
         open(output_path, "w", encoding="utf-8") as outfile:

        for line in infile:
            total_lines += 1
            email = line.strip()

         
            if not email:
                continue

            if email not in seen:
                seen.add(email)
                outfile.write(email + "\n")
                unique_count += 1

        
            if total_lines % 1_000_000 == 0:
                print(f"Processed {total_lines:,} lines, {unique_count:,} unique so far...")


    print(f"Total lines processed: {total_lines:,}")
    print(f"Unique emails written: {unique_count:,}")
    print(f"Output saved to: {output_path}")



if __name__ == "__main__":
    input_file = "emails.txt"   
    output_file = "emails_unique.txt"

    remove_duplicates_from_file(input_file, output_file)
