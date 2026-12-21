next set of instructions:

----2026-12-21 xxxx----

- Droidex: I like what I see. Make the default Per column at 4, as that is also how the screen looks at the game-side; if the user needs to change, we can do so. Not sure why your page 6, at setting it with 5 Columns and 4 per column, the last page is showing 4 columns for 2 rows, then the last 2 rows is showing 3 columns; so it doesn't match the screen at the game-side; weird.  Do you need me to show you a screenshot of the last page at the game-side so you can understand? Show me preview.

- Mission Alert: ready for commit

- Sandcrawler:

- Path Guide:

- Base Map:

- Cantina Trader:

- 

- 

----2026-12-21 1157----

- Mission Alert tab, no need for the Audio Locked icon and the Local Time to take 2 visual lines. How about have the Audio Locked icon under the STANDBY - CONFIGURE, since it has to do with that altering screen, and also the Local Time, have it in betweewn the Standby - Configure and the Ready icon. I'm just trying to tighten up the visual. Show me preview.

- Droidex, can you make it up to 5 columns, as that is exactly how the actual Droidex in the game is, so it would be easier to look at both screens to look for a difference; and make 5 the default view. I just saw the Ion Probe droid with the flask, hover over and see that Mouse has a green check (owned, Rainbow), and the other 2 showing needed. I thought I had mentioned that at the Droidex tab, I want to see the Fusion recipe, but not necessarily if I have any of them nor if it has been placed or not, as the Droidex is simply an informative tab that we haven't fully developed just yet. The Droidex will have very nice information in the coming future, I just haven't supplied you the .csv data yet. Show me preview.

- Sandcrawler, pressing and holding the + - is not triggering the continuous + or -, as most things in computers are. Can it do that. In fact, any + or - should have such feature, if the user press/hold said button, it should continue to move; nothing crazy that jumps from 45 down to 0 in a second, maybe whatever the normal is on most programs, .25 of a second, .50 of a second; don't really know. If a Kyber is active and it supersedes the one that is requested, no need to show both; said droid has been acquired. Show me preview.

- Path Guide, noticed that in-game, I have Path 1, Rebirth 41 at the top of the index, so it is showing me 42 and the + - with 43. I needed to go to an earlier path, to check on something, and pressing the - did not allow me to get back. I need for the Path Guide to follow my rebirth, as you gave me that button, but if I do press the - +, I need it to react and move back/forth, and if I press the Follow my rebirth, then gets back into showing me the next. There are moments that I do need to see what was used before, and in fact, to show the Path Guide just as normal, meaning, to show if I own it, it's location, etc. Show me preview.

----2026-12-21 0013----

They just announced that Kyber Red is coming next weekend. I'm sure they'll supply a new list of rebirths.

I did notice that at the Droidex, I selected Fusion Recipe, and hover over some of the red flask and it showed the recipe, but some didn't; is there a reason?  If the reason is because such droid is not part of that specific path, it's OK to still show the Fusion Recipe for to create that Fusion Droid in any path, even though it may not be used; for information purpose mainly.  Make that change for the next update.

Also just noticed that the Droidex shows Auto, Phone, Tablet, PC; so does Cantina Traders, and who knows which others. Wouldn't it make sense to have it at the index header side for an "all" usage?
If so, make that change for the next update. By the way, the Droidex should not be following what is purchased, sold, fusion, etc. That's just an informative page that we have not developed yet. It would be nice to also add what we have done to the others, Auto, 1,2,3, Comfortable, Compact, Per column, Fit. No need to have the Follow my rebirth or that other, as again, it's just an informative page regarding each droid; that we haven't developed just yet.

Also noticed that each tab, when selected, it's showing the tab name twice, meaning, it shows the Cantina Trader 20261212-1306, and just below it then shows Cantina Trader nice header.  Wouldn't it make sense to show once, takes 1 less line off the header for that section. Seems that the top line is the necessary one, the ones that shows the tab name and the versioning timestamp, so remove the one just below it in all the other pages. Make that change for the next update.

On the Mission Alert, which I think it's the only page that you did not create, let's make adjustments to make it look and feel like the other pages that you created. I do like how it looks, so not many changes might be needed, but it can surely use some adjustments to match the rest. First, I think you can make it tighter, no need to take so much screen area. I already gave you instructions to remove the Droid Tycoon World Mission Alert Tracker header, and the logo. The Auto, Phone, Tablet will go on the main index hub. I think keeping the Local time still a good thing, and I do like the rest of it, just would be nice to see the buttons do something; as not all seem to do anything. I pressed the Alarm Ring Duration, they did nothing. Same with the Early Warning, Cycle Interval. I do like the AUto-fill next :00/05, that is a great option! For example, I would imagine that if I had pressed the Normal (35m), the Now +30m would show, as it does now, but if I pressed the Event (15m), it should change to +15m, and the time intervals would also change; Custom doesn't do anything, would be nice if it did. Same with the Alarm Ring Duration, yet it always shows Until Stopped. Let's make those changes for the next update.

When all tabs are closed, I always see at the bottom: Pick a tool above to open it here. I wonder if in that page some kind of whats-what regarding the tabs could be in place, maybe how-to, what they do, etc. Maybe that's something that can be worked on for future implementation.

Show me the preview on the changes, and await for my response to commit.

----2026-12-20 1910----

So is the new data workflow from now on this style of csv data for import?  If so, I'm guessing you have to supply me a new workflow .py and .yml. Also I guess tell me which files I should remove off the folders then.
On your questions:
1. No need for a counter.
2. Yes, they can also be activated or maybe come activated off the fusion depending if 2 of the recipe droids were activated at that moment.
3. Yes, but at that point, it might be better to simply re-roll on the final fusion recipe, so I wouldn't even bother about it.

Regarding the new flask icon for the Fusion Recipe droids, let's make that flask red, as the other one is green.  One will denote it's use for a recipe, the other one will denote it's the Fusion recipe itself.  For example, Groundmech would be green, as it's use for a recipe; whereas the SCRP-R would be red as that is a finished Fusion Recipe recipient.  If I hover over the flask, then show me what is needed to create it, and if some do exist already. Do not remove the information you already have at the Fusion Recipe droids, for example, that same SCRP-R shows (45) Stellar (16k) Gonk R6 Groundmech shared; don't remove that information, I like to see that on the screen quickly, but do include the red flask in the same location as I am seeing the green one for the Gunrunner, so keep all in order.
At the Droidex tab, I need a All, by Rarity, by Class, Fusion Recipe selector. Also include the red flask from above for those droids that are Fusion Recipe droids; as well as their recipe if hover over just like at the other pages.
At the Missions Alert, it seems that multiple of the buttons are not actually working, I don't see changes. I tried selecting the 15 Event, didn't see change, the 30 sec alarm, no change, etc. Maybe some of them are working, just not seeing any changes on the screen. For example, if I press the 15 Second alarm ring duration, it continues to show Until Stopped. But then when the alarm notifies, it's at 1:30. So I'm not sure some, if not most, of the buttons are not actually working properly.  Also, let's make it look like the other pages that you have created, as in, the DROID TYCOON logo and WOrld Mission Alert Tracker can be removed, as this was the very first page Gemini help me create and it added all that. Let's make it look like the other pages you have created; don't change how it works, just make sure the buttons do what they are supposed to. Please verify all of them!

By the way, I have cloned the repo for -preview, and I'll probably upload there for testing, if all looks good, then I'll upload onto the main one.
Show me the preview.

----2026-12-18 1432----

I like the new changes and updates; let's have them ready for the next commit.
At the Sandcrawler, the default is Rarity ALL to show, which is great. Can you make it that if I press ALL, and they are ALL selected, to DESELECT them ALL, so I can then chose the rarity/rarities that I want?  So the ALL button has the same effect as the other buttons, meaning, if I press any of the other they select/deselect that specific one. I think that would be a nice feature. No need for preview if that is possible, if it can, let's implement it on the next commmit.
I also like the idea at the Sandcrawler about purchasing the Iconics, but that truth is that could happen at any moment, as they are purchased at the Nova Shop area. Can that be added to the Path Guide and Base Map also, just like that, at the bottom side.  Show me a preview of each.
I really like the Focus option at the Sandcrawler. I wonder if that could also be added to all the tabs, and to make it even better, when it goes into Focus mode, I noticed the Path and Rebirth option goes away. It would be very nice if the Path and Rebrith option gets moved just to the left of Awake button, and then have all the tabs available at the middle/top of the edge of the Focus, but only show on the Focus the one tab that has been selected.

----2026-12-16 1150----

I like what you have done. The following need to be adjusted or fixed.
At any time in the game, if I press the Reset game at the top, after the confirmation, all tabs must be cleared, and the next path should be set for all tabs.
At the Sandcrawler, I like the 1/2 when I purchase a droid that I may need multiple, but I need you to take into consideration that if a droid was purchased, and is needed for future Fusion Recipe, then that droid counts towards that, no need to show 1/2 or 2/2, as me seeing the 1/2 may make me buy a 2nd one, and I really don't need a second one, but to use that one for future Fusion Receipe within that same Path. For testing purpose, at Sandcrawler I have Path 1 selected, and I have purchased the first 9 droids, all Default, and I am seeing multiple of them showing 1/2 or 1/3. Then I searched why it's requesting 2 Pit for example, and I can only think it's because Pit is needed for 1, and Pit is needed for a Fusion Recipe for a RO-TOR, which is needed for 46. We need to take into consideration that I really don't need 2x Pit, but need to see the Fusion icon next to Pit to show me that it will be used for a future Fusion Recipe within that Path. When I hover over the Fusion icon, it would be nice to see the droid that it will create, what rebirth it is needed for, and what variant. Same with noticed A-LT; needed for 3,6,36 in multiple variants, so obviously the 1 purchased can be upgraded via chips, but it is also needed for a Fusion Recipe for a SKM-MR at 41; but 2 are needed, not 3; as again, the one that is built into the Fusion Recipe would count towards the plan A-LT needed at 3,6,36; I would need for that SKM-MR to be Kyber to count for 36, even though 41 needs a SKM-MR Stellar, I would have to upgrade to Kyber for 36. Get how they work?
Let's also make some adjustments at the Path Guide based on Sandcrawler. Let's say I purchased the same 9 droids mentoined above, but they haven't been crafted nor placed at the Base Map, but let's at least show a purchased, waiting on crafting, at the Path Guide, so I know to look for it in the purchased droids, craft it, place it. What kind of icon can we come up with that will denote that; purchased, needs crafting, placement. Nicely would be when I hover over the icon that it shows that it has been previously purchased at the Sandcrawler, what rebriths it's needed for, and the variants along with the chip and kyber costs. In fact, let's add a notification at the notification area showing the droids that are purchased at the Sandcrawler that have yet to be crafted and placed, so I can easily press on them at the notification side and place them; almost like the Safe to Sell notificaton, but backwards, asks for placement location, and maybe even shows the variant, just in case I may have upgraded it or purchased a higher one and let me select it at that moment.
Show me preview; really like what you have done.

----2026-12-15 2200----

So you have an idea, this is how important this is for me, that I can see me making use of the 'Open standalone', as that is the beginning of the game, and at this time, with the last Github commit, I can see from 0-12; see screenshot. Not sure why you are showing such a small windows for PC/browser (0-3 / 3-8). I can forsee 0-12 / 12-42, if I use the Path 1 from the commit at the Github. Is ther a way that if I don't do the Open Standalone that the windows can be resized on the fly?  Is that what those Columns 1 3 Rows and Compact are for?

----2026-12-15 1700----

I like the shopping cart, siren, and upgrade icons. I do see on the example that some are purchased, for example, 3 B-U4D, needs up to Diamond for rb 7, and the way I'm reading it is that I purchased a Default (as that's what I'm seeing all the way to the right), so I still need to upgrades (since it's showing the upgrade icon).  If so, then let's not gray out the future variants that it needs. If it clears the rebirth, then sure, gray that one out, again, the same example, gray out the 3 and B-U-4D as the Default will clear such, but keep the Gold and Diamond stamps bright, so I know what I would need to purchase; thus the repurchase icon is showing.

At the Iconics, I like what you did, but let's use the following text: Iconic droids can be purchased at Nova Shop for 1M Credits.
Also at the Iconic bottom portion, remove the rebirth numbers, as they can be obtained at any moment; I was just telling you when I usually get some of them.

Also, for the Fusion Recipe droids that are in the list, as they can't be purchased off the belt, I need to know what is needed. So show 43 ARM-Core (shopping cart) (siren) variant(s) needed, then droids needed for that recipe.  If a droid that is part of that recipe is acquired, then gray it out. If the same droid is needed on multiple recipes, then I need to know, as some of them do require multiple, so if that droid is used for one recipe, I have to go get another one for the other recipe.

At the Base Map, for testing purposes, I placed a SKM-MR Stellar at AS5, which marked the SKM-MR at 41 as done, and the Snow Mouse at 35 as done. Visually I don't see the Snow Mouse on my base, as it's within the SKM-MR, but I do need to know that I must upgrade the SKM-MR to Kyber to meet RB 37, as that requires it. Not knowing will trigger me to go get a Snow Mouse and upgrade it, instead of simply upgrading the SKM-RM.  I need to know somehow that the SKM-MR at AS5 must be upgraded to Kyber to meet RB 37.

Can you give me a preview of what it would look like if we did 2 columns for the PC and tablet mode, as I am seeing a lot of empty space at the Sandcrawler, and I would like to maximize my screen, as again, the belt does spool the blueprints fairly quick, I think it's like 40-45 seconds from the momenty they show up until they disappear. So if I can see more, it's easier to purchase what I need, if I see it on the belt.

---------------------
