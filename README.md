# S-26
Recreate the Accounts Sheet to automate the creation.

## Motivation

We use this form in Vietnam, an the Vietnamese language has many non-ascii characters. Editing the regular file with programs like Chrome, Edge, on iOS or Android lead to many artifacts in the final PDF. It seemed that you can only work with this pdf in Acrobat reader.

Another reason is the currency format. For Euro and Dollar it makes sence that the values have 2 decimal points. But since 1 Dollar equals approximately 25000 VND, there are effectively no fractions of a Dong in balancing. But every entry has three extra points: the decimal point and the tailing two zeros.

You can also not automate to fill out the form, since the AcroForm cells are not numbered. Otherwise it could be easier automated.

## Insight to the pdf format

Many parts of the pdf are actually human-readable. Just look at the head of the file:

```pdf
%PDF-1.4
%ÐÕÑ™
1 0 obj
<<
/Author (Watch Tower Bible and Tract Society of Pennsylvania)
/CreationDate (D:20250820151646-04'00')
/ModDate (D:20250820152145-04'00')
/Producer (Acrobat Distiller 25.0 \(Windows\); modified using iTextSharp� 5.5.13.4 �2000-2024 iText Group NV \(AGPL-version\))
/Title (Accounts Sheet   \(English\))
>>
endobj
2 0 obj
<<
/AcroForm <<
/CO [3 0 R 4 0 R 5 0 R 6 0 R 7 0 R 8 0 R 9 0 R 10 0 R 11 0 R 12 0 R 13 0 R 14 0 R 15 0 R 16 0 R 17 0 R 18 0 R
19 0 R 20 0 R 21 0 R 22 0 R 23 0 R 24 0 R 25 0 R]
/Fields [26 0 R 27 0 R 28 0 R 29 0 R 30 0 R 31 0 R 32 0 R 33 0 R 34 0 R 35 0 R 36 0 R 37 0 R 38 0 R 39 0 R 40
```

No worries, the four bytes in the second line are intended to be unreadable (> 0x80) by PDF definition. The producer actually has an error, but Acrobat Reader uses the later XML values in UTF-8 to show it correctly.

And in total there are 535 AcroForm fields in this one PDF. A lot of accounting ... Here example 230:

```
230 0 obj
<<
/AA <<
/F 1167 0 R
/K 1168 0 R
>>
/AP <<
/N 1169 0 R
>>
/DA (/TiRo 0 Tf 0 g)
/DR <<
/Encoding <<
/PDFDocEncoding 543 0 R
>>
/Font <<
/HeBo 544 0 R
/Helv 545 0 R
/TiRo 546 0 R
/ZaDb 547 0 R
/Arial 548 0 R
/JWKnoll 549 0 R
/SegoeUI 550 0 R
/Webdings 551 0 R
/Arial,Bold 552 0 R
/Jacksonville 553 0 R
/JWKnoll-Medium 554 0 R
>>
>>
/F 132
/Ff 12582912
/FT /Tx
/MK <<
>>
/Q 2
/Rect [359.701 115.917 406.008 130.158]
/Subtype /Widget
/T (902_52_S26Value)
/TU ()
/Type /Annot
/V ()
>>
endobj
```

It is one of 312 `S26Value` fiels.
