#!/bin/bash

year=2024
count=0

echo "Next 20 leap years starting from 2024:"

while [ $count -lt 20 ]
do
    if (( (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0) ))
    then
        echo $year
        count=$((count + 1))
    fi
    year=$((year + 1))
done
