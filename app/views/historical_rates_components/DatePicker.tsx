import React, {useCallback, useEffect, useState} from "react";
import {fmtDate, getOneMonthBeforeFromToday, getTodayDate, reformatDateAsString} from "@/app/helpers/formatData";
import {StyleSheet, View} from "react-native";
import {Button} from "react-native-paper";
import {DatePickerModal} from "react-native-paper-dates";
import * as Haptics from "expo-haptics";

interface DatePickerProps {
    setStartDateString: (date: string) => void;
    setEndDateString: (date: string) => void;
}

export const DatePicker: React.FC<DatePickerProps> = ({ setStartDateString, setEndDateString }) => {
    const [range, setRange] = useState<{ startDate: Date; endDate: Date }>({
        startDate: getOneMonthBeforeFromToday() as Date,
        endDate: getTodayDate() as Date,
    });
    const [open, setOpen] = useState(false);



    const onDismiss = useCallback(() => {
        try {
            try{
                Haptics?.notificationAsync(
                    Haptics?.NotificationFeedbackType?.Success
                )
            } catch (error: any) {
                console.error(error?.message);
            }

            setOpen(false);
        } catch (error) {
            console.error("Failed to dismiss:", error);
        }
    }, []);


    const onConfirm = useCallback(

        ({ startDate, endDate }: { startDate?: Date; endDate?: Date }) => {
            try{
                setOpen(false);
                if (startDate && endDate) {
                    setRange({ startDate, endDate });

                    try{
                        Haptics?.notificationAsync(
                            Haptics?.NotificationFeedbackType?.Success
                        )
                    } catch (error: any) {
                        console.error(error?.message);
                    }

                    setStartDateString(reformatDateAsString(startDate) as string);
                    setEndDateString(reformatDateAsString(endDate) as string);
                }
            } catch (error: any){
                console.log(error?.message)
            }
        },
        [setStartDateString, setEndDateString]
    );

    useEffect(() => {
        try{
            setStartDateString(reformatDateAsString(range.startDate) as string);
            setEndDateString(reformatDateAsString(range.endDate) as string);
        } catch (error: any) {
            console.log(error.message)
        }
    }, [range.startDate, range.endDate, setEndDateString, setStartDateString]);

    const openDatePickerDialog = React.useCallback(()=>{
       try{

           try{
               Haptics?.notificationAsync(
                   Haptics?.NotificationFeedbackType?.Success
               )
           } catch (error: any) {
               console.error(error?.message);
           }

           setOpen(true);
       } catch (error:any){
           console.log(error?.message);
       }
    }, [])

    // @ts-ignore
    return (
        <View style={styles.datePickerContainer}>
            <Button
                mode="contained-tonal"
                onPress={() => openDatePickerDialog()}
                buttonColor="#2E6F40"
                textColor="white"
                icon="calendar"
                style={styles.datePickerButton}
            >
                {fmtDate(range.startDate)} - {fmtDate(range.endDate)}
            </Button>

            <DatePickerModal
                locale="en-GB"
                mode="range"
                visible={open}
                onDismiss={onDismiss}
                saveLabel={"Select Date"}
                startDate={range.startDate}
                endDate={range.endDate}
                onConfirm={onConfirm}
                validRange={{
                    startDate: new Date(2025, 7, 27),
                    endDate: new Date(),
                    disabledDates: undefined,
                }}

            />
        </View>
    );
};

const styles = StyleSheet.create({

    datePickerContainer: {
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 10,
        marginTop: 6,
        marginBottom: 0,
        paddingBottom: 0
    },
    datePickerButton: {
        borderRadius: 4,
    },
});

export default DatePicker;