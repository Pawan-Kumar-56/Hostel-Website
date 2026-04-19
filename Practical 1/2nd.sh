#!/bin/bash

read -p "Enter a number: " num

sum=0

while [ $num -gt 0 ]
do
    digit=$((num % 10))
    sum=$((sum + digit * digit))
    num=$((num / 10))
done

echo "Sum of squares of digits is: $sum"
