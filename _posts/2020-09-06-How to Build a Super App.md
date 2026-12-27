---
layout: post
title: How to Build a Super App
category: east-meets-west
---

_This post originally appeared on Substack as a part of my newsletter, [East Meets West](https://eastmeetswest.substack.com/?ref=ryanrodenbaugh.com). Please visit there to subscribe 😁_
{: .note}

_A slightly edited version of this article was also republished on TechinAsia.com, you can read that [here](https://www.techinasia.com/deep-dive-super-app-booming-east-not-west?ref=ryanrodenbaugh.com)._
{: .note}



## Introduction

When I set out to write a newsletter about the tech industry in Asia, I first wanted to write about “Super Apps”.

To confidently write **this** post, I needed to spend time studying existing super apps (hence issues on [Gojek](https://eastmeetswest.substack.com/p/gojek?ref=ryanrodenbaugh.com), [Grab](https://eastmeetswest.substack.com/p/grab?ref=ryanrodenbaugh.com), and [WeChat](https://eastmeetswest.substack.com/p/wechat-a-not-so-brief-history?ref=ryanrodenbaugh.com)). I wanted a better understanding of what makes Super Apps so powerful and what differentiates them from the monster FAANG apps of the west.

Gojek’s engineering blog [provides](https://www.gojek.io/superapp/?ref=ryanrodenbaugh.com#:~:text=A%20Super%20App%20is%20many,for%20a%20mobile%2Dfirst%20generation) the most succinct definition of a Super App,

> “A Super App is **many apps within an umbrella app**. It’s an Operating System that unbundles the tyranny of apps. It’s a portal to the internet for a mobile-first generation”

While these days there are many Super Apps (and many companies trying to be Super Apps), the term Super App is most often associated with [WeChat](https://eastmeetswest.substack.com/p/wechat-a-not-so-brief-history?ref=ryanrodenbaugh.com), the massively popular Chinese Super App. In the context of WeChat, you will often hear it described as the “one app to rule them all”

![One Ring - The One Wiki to Rule Them All - Fandom](/assets/posts/how-to-build-a-super-app/cdb54a5fbb.webp){: width="680" height="453"}

The "One Ring to Rule Them All" from Lord of the Rings
{: .caption}

While WeChat may have been the first app to embody the principles of a modern SuperApp, the origin of the term dates back to 2010.

## History

Does the name Mike Lazaridis mean anything to you? Mike is the founder of Research in Motion (“RIM”), manufacturer of the BlackBerry device. Mike is also the inventor of the concept of a Super App.

In 1999 BlackBerry debuted one of the world’s first smartphones, the [BlackBerry 850](https://www.pocket-lint.com/phones/news/137319-farewell-blackberry-os-here-are-the-23-best-blackberry-phones-that-changed-the-world?ref=ryanrodenbaugh.com).

![A history of BlackBerry in nine iconic handsets (and one 'meh' tablet):  Photos - ZDNet](/assets/posts/how-to-build-a-super-app/fa03eacce7.webp){: width="300" height="225"}

By 2010, the Blackberry was on top of the world

-   It was the #1 smartphone in America,
-   The #2 smartphone worldwide
-   Sold more than 75 million devices
-   Had more than 200,000 registered app developers
-   Had 14,000+ employees focused on the BlackBerry.

In 2010, about half of [every smartphone](https://www.youtube.com/watch?v=awoB1aeZFYc&ref=ryanrodenbaugh.com) shipped in the world was a BlackBerry device (see chart).

![Pie chart of smartphone market share led by BlackBerry](/assets/posts/how-to-build-a-super-app/a8d955c073.webp){: width="586" height="314"}

In a speech at Mobile World Congress 2010, Blackberry CEO, Mike Lazaridis introduced the concept of a **Super App.**

![Slide titled Super Apps for BlackBerry](/assets/posts/how-to-build-a-super-app/366a00fd9d.webp){: width="680" height="455"}

Mike defined Super Apps as:

> "Super-apps are integrated with other apps, giving a seamless experience across the device. They're contextual - aware of things like your location and status"

> “SuperApps are apps that once you start using them, you wonder how you ever previously lived without them”

Or as Crackberry.com [summarizes](https://crackberry.com/what-super-app?ref=ryanrodenbaugh.com):

> _“**Applications which make use of all the BlackBerry resources available**_. _\[…\] Deep integration across the whole device.”_

_(While these features sound common now, this speech was in 2010 so some of these things were impressive at the time.)_

Mike was describing apps that could talk to each other. For example, he walks through a user looking at an eBay auction and then automatically syncing with the calendar so they could get a reminder when the auction is about to end.

Mike viewed this as a way to create lock-in for the Blackberry device. He was trying to demonstrate that **only** on Blackberry could you connect apps to each other, turning your calendar app or eBay app into a SuperApp with a seamless, integrated experience.

The core difference between Mike’s definition and the modern definitions is that Mike’s was hardware dependent. By using the Calendar app or eBay **on a Blackberry**, those apps would be ‘supercharged’.

The difference with modern Super Apps is that e.g., WeChat is hardware agnostic. In general, there aren’t notable differences between WeChat on Android and WeChat and iOS.

A modern Super App like Gojek could build their own smartphones to further integrate the Gojek experience into users’ lives, but Gojek likely views hardware as commoditized. Both Gojek and Grab’s early go-to-market strategies involved bulk buying cheap smartphones and giving them to drivers on installment plans because most of their drivers did not own smartphones. The markets that many Super Apps operate in (Indonesia, Malaysia, India, Thailand, etc.) don’t have a lot of purchasing power when it comes to smartphones.

Today, Blackberry devices are mostly a relic of history. While I give Mike and Blackberry credit for creating the term Super App, they can’t get credit for the value capture and ecosystem that modern Super Apps have built.

In the rest of this issue, we will cover:

-   Characteristics of Super Apps
-   Non-obvious benefits of running a Super App
-   Why we don’t have them in the west and how that could change

_(Side note: Surprisingly, Blackberry still did about $1bn in revenue last year, but that’s down from a peak in 2011 of about $20bn)._

(Sources: Mike’s full Super App presentation on YouTube: [Part 1](https://www.youtube.com/watch?v=afFa_AQ5ZKQ&ref=ryanrodenbaugh.com), [Part 2](https://www.youtube.com/watch?v=lJsIMLkFDcQ&ref=ryanrodenbaugh.com), [Part 3](https://www.youtube.com/watch?v=T-g-OpNmRIs&ref=ryanrodenbaugh.com))
{: .caption}

## Characteristics of Super Apps

Each Super App took a unique path to become one. There is **no single set path** to building a Super App (i.e., you don’t _need_ messaging, you don’t _need_ native ridesharing):

-   WeChat started as a messaging app within a big company and offers ridesharing via a partnership with Didi.
-   Gojek started as a taxi dispatcher and is only now trying to add a messaging function

There are, however, several characteristics that each of the Super Apps I’ve studied have or are in the process of adding:

-   Super Apps should be a **destination** on the phone. Baidu (“Google of China”) is seeing its value tank as more people are using Tencent’s WeChat for vertical searches (i.e., shopping searches start in WeChat rather than on Baidu). WeChat is a destination, you can search and purchase in the same flow, whereas Baidu is not.
-   Super Apps have a **direct relation with their users** (i.e., they don’t need a search engine for their users to find them). Budding Super Apps should be concerned with over-reliance on aggregator platforms like Google and Facebook.
-   The app should have at least one **high open-rate** service/function. WeChat started with chat (something everyone uses multiple times per day). Gojek and Grab started with ride-sharing (could be daily for some, maybe weekly for most) and added more daily use functions like news. Grab and Gojek are now also trying to add a chat functionality.
-   Super Apps need to **own their user’s wallets**. Having native payment offerings creates strong lock-in to the Super App’s ecosystem and streamlines all other offerings within the product. In my WeChat issue, I described mini-programs as _“a storefront built on top of a payments app, rather than a payment experience build into a website.”_
-   **Partnerships and openness are critical.** While WeChat did start several of its service lines in-house many of them come from third-party companies that they bought or invested in. One company cannot successfully build the best product for dozens of verticals.
-   As a result of the need for openness, it’s important that companies pursuing this strategy **DO NOT have “[Not Invented Here](https://en.wikipedia.org/wiki/Not_invented_here?ref=ryanrodenbaugh.com#:~:text=Not%20invented%20here%20(NIH)%20is,and%20costs%2C%20such%20as%20royalties.)” syndrome.** Super Apps need to be okay with their partners’ apps succeeding with their ecosystem. Given things I’ve read about how Facebook has handled Instagram and WhatsApp integrations, it’s a reason to be bearish on their Super App ambitions.
-   Super apps need to **go deep on** **multiple verticals.** Grab doesn’t offer just a surface level financial product (e.g., a mobile wallet), they have _Grab Financial_ that offers a suite of financial products from financing to insurance. I’ll touch more on this point later in this post.

And one bonus characteristic:

-   (This one is more tongue in cheek than serious) … For now, at least, Super Apps use the same design layout where the Super App **home screen resembles that of your phone’s home screen.** This isn’t a mandatory characteristic but is common throughout all Super Apps I’ve viewed. Below are the current or former home pages of Grab, Gojek, WeChat Pay, and Alipay. Notice that they look the same. Try searching “Paytm home screen” or “Meituan home screen”. You will find the exact same format. My guess is that one of these apps laid out this format first (I think Alipay) and then WeChat copied and then everyone copied WeChat. The more generous interpretation is that Super Apps recognize that they’re competing with your phone’s operating system (whether iOS or Android and their app stores’ apps) and they want their app home screen to resemble that of your phone home screen. ¯\\\_(ツ)\_/¯

![Screenshots of four super apps including Gojek and WeChat Pay](/assets/posts/how-to-build-a-super-app/2f9372fde3.webp){: width="680" height="318"}

## Benefits of SuperApp-Dom

Some potentially less obvious benefits:

-   Super Apps have a **significantly lower cost of acquisition** for new users. The obvious part of this would be that if WeChat rolls out a new social function, that product is sharing the same social graph as their other apps and so porting info over or connecting accounts is easier. Where this point is less obvious is around financial products. Each time a FinTech app brings on new users they pay non-trivial costs, to multiple vendors to run know-your-customer (KYC) and anti-money-laundering (AML) checks on new users. If a user goes through KYC/AML for Grab Wallet, they (presumably!) don’t need to go through that same KYC for Grab Insurance or lending. This decreases the cost of acquisition of new customers.
-   Super Apps have **higher lifetime value** with their users**.** As far back as 2015, WeChat [had](https://qz.com/179007/wechat-is-nothing-like-whatsapp-and-that-makes-it-even-more-valuable/?ref=ryanrodenbaugh.com) an average revenue per user (ARPU) of about $7, and investment banks in 2014 [pegged](https://www.wsj.com/articles/heard-on-the-street-whatsapp-is-down-for-china-messaging-1392874502?tesla=y&ref=ryanrodenbaugh.com) WeChat’s value per user (as measured by Tencent’s stock price) at ~$95/user. Likely, this number is much higher for WeChat now given that in 2015, mini-programs didn’t exist yet. As a point of comparison, [Facebook’s 2019 ARPU](https://www.cnbc.com/2019/11/01/facebook-towers-over-rivals-in-the-critical-metric-of-revenue-per-user.html?ref=ryanrodenbaugh.com#:~:text=Facebook%20is%20generating%20more%20money,highest%20ARPU%20in%20its%20history.) is $7.26, about what WeChat’s was in 2015.
-   Super Apps have a **comprehensive collection of user’s data**. Imagine having direct access to your users’ financial transactions, social media posts, taxi history, knowing what celebrities they follow, and a myriad of additional health and financial data. You could do a lot with that. 📞Incoming call from Cambridge Analytica📞

## Why don’t we have Super Apps in the West?

> If you live in America, you’ve heard of Super Apps. If you live in Asia, you’ve used one.

If you look at Europe and North America, there are no dominant Super Apps. It’s impossible to say with certainty why Super Apps aren’t common in western countries (and I’ll specifically talk about America here since it’s the country I’m most familiar with), but here are my four hypotheses:

**1.** **It’s tough to build a Super App for a country with an established internet economy** (e.g., America). The current group of well-known Super Apps started in countries with underdeveloped internet economies. WeChat (China — at the time was underdeveloped), Gojek (Indonesia), Grab (Malaysia and southeast Asia), Alipay (China), Zalo (Vietnam), Paytm (India), and others.

Part of this is due to the fact that there is already such a wide selection of apps in the United States that it would be tough for one app to consolidate all of those applications’ features into one (better!) “Super App” experience.

Some of this is due to **path dependency**. Talking about QR codes in China, Ben Thompson [says](https://stratechery.com/2020/visa-plaid-follow-up-apple-v-fbi-round-2-2020-differences/?ref=ryanrodenbaugh.com),

> It is tempting to look at how payments work in countries like China**,** but that ignores the path dependency of one market using cash until recently, and the other receiving unsolicited Bank Americards 51 years ago**.** **Once a job is done** — and credit cards do their jobs very well — **it takes a 10x improvement to get users to switch**, and, in a three-sided network, that 10x is 10

In the same way that the US and China are on different paths regarding payments, we’re also on different paths regarding applications and the mobile web.

Super Apps could simplistically be thought of as platform companies that are able to build out many verticals within one app. This has worked well in markets like China, Indonesia, etc. because **those markets did not have strong incumbent competitors.**

After Gojek had a strong market position in ride-sharing, you could imagine a very MBA-like conversation happening at the company where leaders asked, “what is the next biggest TAM market that is underserved that we can cross-sell our existing user base?” From there they landed on markets like insurance, travel, medicine, and all the other many products they offer.

It’s possible that several app experiences within one app could be superior, but at this point, many in the west are okay with and have been trained to be okay switching between multiple apps for things, adding credit card info to new apps, and all the other laborious functions of adding new apps.

Uber, iMessage, and Twitter all do their individual jobs well. A new app that wants to recreate all those experiences would have a high bar to clear to get users to switch.

_(h/t Abheek Anand for guiding my thinking [here](https://disruptive.asia/super-app-talent/?ref=ryanrodenbaugh.com))_

**2.** Super Apps are mobile experiences and **most western countries are not mobile-first countries.**

Even though Indonesian internet usage is surging, reaching about [~65% of the population in 2019](https://www.thejakartapost.com/life/2019/05/18/indonesia-has-171-million-internet-users-study.html?ref=ryanrodenbaugh.com), only [about](https://www.statista.com/statistics/1084007/indonesia-share-of-population-using-a-computer-by-area/?ref=ryanrodenbaugh.com#:~:text=In%202018%2C%20approximately%2025.85%20percent,the%20internet%20is%20still%20increasing.) 26% of the population were using a computer as of 2018.

Super Apps are primed for their mobile experiences. As far as I know, Gojek and Grab don’t offer desktop experiences. WeChat notoriously has a very stripped down and basic desktop experience (basically, just chat).

As America becomes a more mobile-first country (with younger generations leading the charge), it’s possible we could see popular consumer apps (e.g., TikTok) add Super App like functionality.

On the individual app level, what are some new apps that have taken historically desktop-based experiences and turned them into mobile experiences for younger generations? This has been prevalent throughout the FinTech industry. There’s no better example than Robinhood turning your brokerage account into a sleek mobile experience. All the challenger/neo-banks fit these criteria of taking previously clunky, desktop experiences, and turning them into sleek mobile experiences.

**3.** As I proposed in my [earlier WeChat issue](https://eastmeetswest.substack.com/p/wechat-part-2?ref=ryanrodenbaugh.com), _“To be a truly generalizable Super App, **you need to own your user’s wallet**.”_

A key element of all the Super Apps I’ve previously covered is that they own or have a direct connection to users’ bank accounts. Part of this is due to the fact that in the countries these apps operate, the populations were largely unbanked or cash-dependent prior to the Super App’s solution. To some degree, companies like Gojek needed to help their users move into digital payments because it made it easier for them to process transactions. Also, compare this to the US where [only](https://www.fdic.gov/householdsurvey/?ref=ryanrodenbaugh.com) about 7% of the population is unbanked.

This explains why you see aspiring Super Apps like Facebook (via [Facebook Financial](https://about.fb.com/media-gallery/executives/david-marcus/?ref=ryanrodenbaugh.com)) or Uber (via [Uber Money](https://www.uber.com/newsroom/introducing-uber-money/?ref=ryanrodenbaugh.com)) really trying to earn their user’s deposits. But again, the problem is that many Americans are pretty satisfied with their current bank/digital wallet offerings and so there will be a high bar to get them to switch to an alternative product.

When you own your users’ deposits, benefits include:

-   You decrease the fees associated with third party debit and credit card processor transactions.
-   When offering users additional financial service products (loans, margin trading), you already have a vividly clear overview of their financial health and can provide best-in-class underwriting
-   It decreases the barrier to users making additional transactions within your ecosystem’s products.

**4.** It is important that Super Apps have **strong positive relations with the governments** of the countries they operate within. The leaders of countries with Super Apps, seem to really love them. The Indonesian President fired a cabinet member that appeared to be anti-Gojek and then appointed Gojek’s founder to his next cabinet. You can’t get much cozier than that. Well, unless you’re Tencent (WeChat’s owner). There are countless articles talking about censorship within WeChat at the behest of the Chinese government and I believe Tencent’s top executives are also official members of the CCP (as most top company execs must be in China).

In today’s political climate, it’s challenging to imagine an American or European leader going out of their way to promote a burgeoning Super App. Look at how western democracies have treated Facebook and Uber.

As we’ve covered in prior issues, Gojek and Grab have lots of pro-nationalist marketing in which they align themselves with the growth of the companies they operate in.

From **[Uber v. Gojek (Nationalist Marketing & Gov't Relations)](https://eastmeetswest.substack.com/p/uber-v-gojek-nationalist-marketing?ref=ryanrodenbaugh.com):**

> Since early on, Gojek’s marketing language made strong nationalist appeals. As one example, the jackets for each country’s drivers have their national flags embroidered on them. They made an effort to align themselves with all of the countries that they operated in.

And that’s not all just marketing. Gojek appears to make meaningful contributions to Indonesia’s GDP and has increased the standard of living for its drivers. In the case of Grab, Malaysia notoriously had one of the most dangerous taxi industries in the world. While I haven’t seen exact measurements, it’s possible they’ve also increased foreigner’s willingness to visit the country (good for tourism, small businesses, taxes, etc.).

In the case of WeChat, you could argue that the Chinese government likes most of the country’s online activity taking place within one centralized ecosystem where all of someone’s transactions and conversations are linked.

The second point related to government relations is that the US and Europe have stricter anti-trust laws than the rest of the world. If American leaders are talking about breaking up Facebook, OH BOY would they hate an app with dominance and reach like WeChat. Given both the stricter regulation in the west and the current political climate towards big tech, it is possible that regulation could be the biggest barrier to entry of a Super App ever reaching a level of influence like WeChat commands.

As I’m writing this post (September 4, 2020), the Justice Department of the USA is [reportedly planning](https://www.theverge.com/2020/9/3/21421314/justice-antitrust-google-barr-tech?ref=ryanrodenbaugh.com) to file an antitrust case against Google

## What’s the West to do?

Riffing off the hypotheses from above, it’s possible that a Super App could bloom here as the US becomes more mobile-centric due to gen-z and younger generations.

Anecdotally, I (a millennial) remember desperately wanting a Mac in middle school. My 17-year old sister (Gen-Z) could care less about what computer she has (she happily uses the free Chromebook her school gives her).

While I believe it will be difficult for a Western-focused company to build a generalizable Super App (this won’t stop them from trying!), I do believe it is possible for entrepreneurs and existing companies within western markets to build powerful _Super Apps for X._

Some examples of this include

-   Super App for Health
-   Super App for Finances
-   Super App for Travel

There are a number of western apps already trying to brand themselves as a Super App.

Within the finance category, here are a few examples:

![Search result: M1 Finance, the finance super app](/assets/posts/how-to-build-a-super-app/21a9341172.webp){: width="680" height="116"}

![Headline: Revolut launches a super app as it hits 12 million customers](/assets/posts/how-to-build-a-super-app/9cbc94ace9.webp){: width="680" height="171"}

([Source](https://www.altfi.com/article/6661_revolut-launches-new-super-app-as-it-hits-12m-customers?ref=ryanrodenbaugh.com))
{: .caption}

Speaking about Revolut, another commentator [said](https://www.accountingweb.co.uk/tech/tech-pulse/starling-revolut-and-monzo-the-fintech-smackdown?ref=ryanrodenbaugh.com):

> “Revolut has become an expert at shipping new products and features (loyalty, share trading, currency conversion and so on), and is now very much considered to be in the ‘super app’ category. **Could they become the WeChat of the UK?”**

My reaction:

![Older white-haired man in glasses looking sceptical](/assets/posts/how-to-build-a-super-app/b4ae84977c.webp){: width="200" height="135"}

Now, you might be reading this and saying, isn’t a “Super App for X” just a “vertically-integrated app”. Well, yes and no.

**The difference between a Super App and a vertically integrated app** is that a Super app is open and allows other companies to live within its ecosystem, acting as a marketplace or portal, whereas a vertically integrated app is the owner or developer of all the apps within its ecosystem

In my [Gojek article](https://eastmeetswest.substack.com/p/gojek?ref=ryanrodenbaugh.com) I called this out saying:

> “When building a SuperApp (one app for many things) that integrates dozens of services you can opt to build services in-house, have third-party APIs where people can build their own apps, or have formal partnerships where you integrate another company’s services into your app. \[…\] In mid-2018, Gojek launched its third-party platform (“TPP”) so that businesses besides Gojek could build apps on its platform. Their goal was to turn Gojek into the operating system of the phone. WeChat enjoys this luxury in China and Gojek wanted the same relationship with Indonesians and other Southeast Asian citizens. Gojek, seems to have relied more on developing services in-house than other SuperApps and this was their chance to begin branching out.”

[From](https://thelowdown.momentum.asia/building-a-strong-superapp-ecosystem-in-southeast-asia/?ref=ryanrodenbaugh.com) Aditi Sharma, Grab’s Director and Head of Startup Programs & Investments:

> “It is clear from the beginning that doing this all by ourselves is not entirely practical. Strategically it makes more sense for us to build a healthy ecosystem of partners around our users. “Hence we are constantly seeking quality partners in the ecosystem to work with on our everyday superapp vision,”

The evolution from a regular app to a Super App looks something like this:

1.  Build 1 killer app (WeChat: messaging) or a suite of complementary apps (Gojek: Motorcycles, taxi, delivery) **in-house**
2.  Do some **formal BD/Partnership deals** where you allow a third-party to offer their services through your app (e.g., WeChat offering ride-hailing via Didi, Gojek offering medical product delivery via Halodoc)
3.  Have a completely open product line where **ANYONE** can create their own app within your app (WeChat: Mini programs)

By this definition, only WeChat is a full Super App. Grab and Gojek are still on step 2, while many of the aspiring Western Super Apps are still on step 1.

For example, let’s take M1 Finance, a Chicago, USA-based company. They do offer several functions (checking account with a debit card, borrowing, investing), but all of those functions are created, managed, and offered by M1.

Let’s take a deeper look at Revolut. Going through their offerings, they include things such as: checking accounts, money transfers, stock and cryptocurrency purchasing, insurance, and other financial related transactions. While some of these might look like partnerships (Stock trading via DriveWealth, Insurance via Simplesurance), they are not in the same way that WeChat and Didi or Gojek and Halodoc are partners.

Revolut uses [DriveWealth](https://finovate.com/drivewealth-powers-commission-free-trading-for-revolut-cardholders/?ref=ryanrodenbaugh.com) to provide stock trading and uses [Simplesurance](https://www.simplesurance.com/?ref=ryanrodenbaugh.com) for their insurance products, but DriveWealth and Simplesurance are behind-the-scenes service providers. Most people trading stocks with Revolut will have no idea they are trading with DriveWealth as a third-party broker.

This is different than if Revolut users could click on “trading” in the Revolut app and it took them to a Robinhood or E-Trade UI that was built into Revolut.

![Finance app menu with crypto, credit, insurance and wealth](/assets/posts/how-to-build-a-super-app/f8fc7dd752.webp){: width="330" height="560"}

(Above is a photo of one of the Revolut UIs. Look familiar? 🤔🤔🤔🤔)
{: .caption}

## Conclusion

The Super App craze has swept eastern countries and western entrepreneurs want to build Super Apps of their own, but many of them are struggling to embrace the open nature of building a Super App. For many reasons, I predict we will see more apps trying to brand themselves as Super Apps because, not least of which, branding yourself a Super App leads to a higher valuation than “vertically integrated” does😉

I’m excited to see attempts at building more Super Apps and I’m eager to try out American contenders.

**In my next issue,** I will go through the crop of aspiring Super Apps (Facebook, Uber, WhatsApp, Amazon, and more!) and break down the bull and bear case for each of them with ideas of my own.

Until then, thanks for reading! If you enjoyed this issue, please share it on Twitter, Hacker News, Reddit, or wherever people might enjoy it!

Something fun to end on. If you’ve ever been to a nightclub in China, you’ve certainly heard “[Made in China](https://www.youtube.com/watch?v=rILKm-DC06A&ref=ryanrodenbaugh.com)” by the Higher Brothers. Check our their other song, “[WeChat](https://www.youtube.com/watch?v=LsQCNtCH2sc&ref=ryanrodenbaugh.com)”.

Thanks for reading💜,

Ryan Rodenbaugh, [@ryanrodenbaugh](https://twitter.com/RyanRodenbaugh?ref=ryanrodenbaugh.com)

DM on X or Farcaster if you would like to discuss any of these ideas (@ryanrodenbaugh)
