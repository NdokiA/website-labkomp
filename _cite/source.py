import argparse
import csv
from pathlib import Path


def build_parser():
    parser = argparse.ArgumentParser(
        description="Convert CSV file from Scopus to a sources.yaml"
    )
    parser.add_argument("csv_path", type=str, help="Path to csv file")
    return parser


def main(argv=None):
    args = build_parser().parse_args(argv)

    input_csv = args.csv_path
    output_yaml = Path("_data/sources.yaml")
    output_yaml.parent.mkdir(parents=True, exist_ok=True)  # Creates _data/ if missing
    doi_column = "DOI"  # Change this if your header has a different name/case

    with open(input_csv, mode="r", encoding="utf-8-sig", newline="") as csvfile, \
         open(output_yaml, mode="w", encoding="utf-8") as yamlfile:
        
        reader = csv.DictReader(csvfile)

        for row in reader:
            doi = row.get(doi_column, "").strip()
            if doi:  # Skip empty rows
                yamlfile.write(f"- id: doi:{doi}\n")


if __name__ == "__main__":
    main()
