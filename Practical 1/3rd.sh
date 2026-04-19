#!/bin/bash

echo "Numbers between 50 and 100 divisible by 3 but not by 5:"

for ((i=50; i<=100; i++))
do
    if (( i % 3 == 0 && i % 5 != 0 ))
    then
        echo $i
    fi
done
