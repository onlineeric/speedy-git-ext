import type { ReactNode } from 'react';
import { chooseUnseenWhatsNewEntry, sortWhatsNewEntriesNewestFirst, type WhatsNewPayload } from '@shared/whatsNew';
import { AutolinksIllustration } from './AutolinksIllustration';
import { AuthorPrefetchIllustration } from './AuthorPrefetchIllustration';
import { AutosquashIllustration } from './AutosquashIllustration';
import { BadgedCommitsIllustration } from './BadgedCommitsIllustration';
import { CommitDateIllustration } from './CommitDateIllustration';
import { CommitNavigationIllustration } from './CommitNavigationIllustration';
import { GitTimeoutIllustration } from './GitTimeoutIllustration';
import { MultiTabIllustration } from './MultiTabIllustration';
import { OpenChangesIllustration } from './OpenChangesIllustration';
import { QuietMenusIllustration } from './QuietMenusIllustration';
import { WebsiteIllustration } from './WebsiteIllustration';
import autolinksRowScreenshot from '../../../resources/autolinks.png';
import settingsAutolinksScreenshot from '../../../resources/settings-autolinks.png';
import filtersShowBadgedScreenshot from '../../../resources/Filters_show-badged.png';
import gitTimeoutScreenshot from '../../../resources/git-timeout.png';
import goToParentChildrenScreenshot from '../../../resources/goto-parent-children.png';
import revealCommitScreenshot from '../../../resources/reveal-commit.png';
import showChangesCommitScreenshot from '../../../resources/show-changes-commit.png';
import showChangesUncommittedScreenshot from '../../../resources/show-changes-uncommitted.png';
import {
  BookIcon,
  BranchIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloudIcon,
  ColumnsIcon,
  FilterIcon,
  GlobeIcon,
  GoToHeadIcon,
  NewTabIcon,
  GiftIcon,
  OpenChangesIcon,
} from './icons';
import { SubmoduleBadge } from './FileChangeShared';
import { InlineRefBadge } from './InlineRefBadge';
import { RefBadgeLegend } from './RefBadgeLegend';
import { dialogSectionLabelClassName } from './dialogStyles';
import {
  ContributorThanks,
  ExternalLink,
  FeatureCard,
  FeatureGrid,
  LinkCard,
  Screenshot,
  ScreenshotPinLegend,
  ScreenshotPinLegendItem,
  Step,
  StepFlow,
  ToolbarButtonSample,
  UiLabel,
  WhatsNewSection,
  whatsNewBodyTextClassName,
  type ScreenshotPinSpec,
} from './whatsNewBlocks';
import { ISSUES_URL, MANUAL_URL, PULL_REQUESTS_URL, WEBSITE_URL } from '../utils/helpLinks';
import {
  ADDED_COLOR,
  DELETED_COLOR,
  SHOWCASE_BLUE_COLOR,
  SHOWCASE_GREEN_COLOR,
  SHOWCASE_ORANGE_COLOR,
  SHOWCASE_PURPLE_COLOR,
  SHOWCASE_RED_COLOR,
} from '../utils/themeColors';

/**
 * The bordered panel older release notes group a topic into, and the body text
 * inside it. Newer entries compose the poster pieces in `whatsNewBlocks` instead.
 */
const calloutClassName = 'rounded border border-[var(--vscode-panel-border)] bg-[var(--vscode-textCodeBlock-background)] px-3 py-2';
const bodyTextClassName = whatsNewBodyTextClassName;

/** Where 5.19.0's pins sit on `settings-autolinks.png`, in percent; re-measure if the screenshot is retaken. */
const AUTOLINKS_SETTINGS_PINS: readonly ScreenshotPinSpec[] = [
  { label: '1', accent: SHOWCASE_BLUE_COLOR, x: 71.5, y: 4 },
  { label: '2', accent: SHOWCASE_BLUE_COLOR, x: 33, y: 22.5 },
  { label: '3', accent: SHOWCASE_GREEN_COLOR, x: 2.8, y: 42.7 },
  { label: '4', accent: SHOWCASE_PURPLE_COLOR, x: 2.8, y: 77.3 },
  { label: '5', accent: SHOWCASE_ORANGE_COLOR, x: 35.6, y: 77.3 },
];

const ADDED_LINE_STYLE = { color: ADDED_COLOR };
const DELETED_LINE_STYLE = { color: DELETED_COLOR };

/**
 * One release's "What's new" content.
 *
 * Content is a `ReactNode` rather than markup-in-a-string so a release can show
 * live UI — the 5.10.0 entry embeds the real `RefBadgeLegend`, which means the
 * release notes demonstrate the actual badges instead of describing them.
 */
export interface WhatsNewEntry {
  /**
   * Exact `package.json` version this content belongs to. It also covers the
   * later patches of its series that have no entry of their own.
   */
  version: string;
  /** One line under the title saying what the release is about; the hero's big type. */
  headline: ReactNode;
  /** Optional decorative visual shown beside the headline in the dialog's hero. */
  illustration?: ReactNode;
  content: ReactNode;
}

/**
 * Release notes shown on first run of a version. A patch absent from this list
 * inherits its series' notes (5.18.1 → 5.18.0), shown only to users who have not
 * seen them; a series with no entry at all shows no dialog, so a minor release
 * with nothing worth interrupting for needs no other opt-out.
 */
export const WHATS_NEW_ENTRIES: readonly WhatsNewEntry[] = [
  {
    version: '6.0.0',
    headline: (
      <>
        Speedy Git has a website:{' '}
        <ExternalLink url={WEBSITE_URL} telemetryAction="whatsNewOpenWebsite">
          <span className="font-bold">speedygit.com</span>
        </ExternalLink>
        , and a manual for every feature.
      </>
    ),
    illustration: <WebsiteIllustration />,
    content: (
      <div className="space-y-6">
        <WhatsNewSection title="Now online">
          <FeatureGrid>
            <LinkCard
              icon={<GlobeIcon className="h-5 w-5" />}
              title="Website"
              address="speedygit.com"
              url={WEBSITE_URL}
              telemetryAction="whatsNewOpenWebsite"
              accent={SHOWCASE_BLUE_COLOR}
            >
              See what Speedy Git can do, read the changelog, and find support.
            </LinkCard>
            <LinkCard
              icon={<BookIcon className="h-5 w-5" />}
              title="User manual"
              address="speedygit.com/manual"
              url={MANUAL_URL}
              telemetryAction="whatsNewOpenManual"
              accent={SHOWCASE_PURPLE_COLOR}
            >
              Every feature step by step, with screenshots and search. In English, 繁體中文, 简体中文, 日本語 and Deutsch.
            </LinkCard>
          </FeatureGrid>
        </WhatsNewSection>

        <WhatsNewSection title="Always one click away">
          <div className="flex items-start gap-3">
            <span className="shrink-0">
              <ToolbarButtonSample
                icon={<BookIcon className="h-6 w-6" />}
                label="Manuals"
                accent={SHOWCASE_PURPLE_COLOR}
              />
            </span>
            <p className={bodyTextClassName}>
              The new <UiLabel>Manuals</UiLabel> button, between <UiLabel>News</UiLabel> and <UiLabel>Help</UiLabel>,
              opens the manual at any time. <UiLabel>Help</UiLabel> now starts with a link to the website.
            </p>
          </div>
        </WhatsNewSection>

        <WhatsNewSection title="Native Japanese or German speaker?">
          <p className={`${bodyTextClassName} mb-3`}>
            I would really appreciate it if any native Japanese or German speaker could help me verify the user manual. It
            was translated by AI, and no native speaker has checked it yet. If you find a translation issue, you are welcome
            to report it on <ExternalLink url={ISSUES_URL}>GitHub Issues</ExternalLink>, ideally with the fix you suggest.
            You are also welcome to fix it yourself, send a{' '}
            <ExternalLink url={PULL_REQUESTS_URL}>pull request</ExternalLink> and become a contributor. Thank you for any
            help!
          </p>
          <FeatureGrid>
            <FeatureCard mark="あ" title="日本語" accent={SHOWCASE_RED_COLOR}>
              日本語版マニュアルは AI による翻訳で、まだ母語話者の確認を受けていません。ご確認いただけると大変ありがたいです。誤訳を見つけた場合は、GitHub
              の Issue でお知らせください。修正案も添えていただけると助かります。Pull Request も歓迎します。ご協力ありがとうございます！
            </FeatureCard>
            <FeatureCard mark="ß" title="Deutsch" accent={SHOWCASE_ORANGE_COLOR}>
              Das deutsche Handbuch wurde von einer KI übersetzt und noch nicht von Muttersprachlern geprüft. Über Ihre
              Hilfe würde ich mich sehr freuen: Melden Sie Übersetzungsfehler gern als Issue auf GitHub, am besten mit
              einem Korrekturvorschlag, oder senden Sie einen Pull Request. Vielen Dank!
            </FeatureCard>
          </FeatureGrid>
        </WhatsNewSection>
      </div>
    ),
  },
  {
    version: '5.26.0',
    headline: 'See when a commit was written and when it landed, and jump from a diff to the real file.',
    illustration: <CommitDateIllustration />,
    content: (
      <div className="space-y-6">
        <ContributorThanks login="jinho9265">
          Both features come from your request in{' '}
          <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/227">#227</ExternalLink>. Thank you
          for describing so clearly where daily history lookup fell short!
        </ContributorThanks>

        <WhatsNewSection title="Every commit has two dates">
          <FeatureGrid>
            <FeatureCard mark="A" title="Author Date" gitFlag="%ad" accent={SHOWCASE_BLUE_COLOR}>
              When the change was first written. This is the date column you already had, under its full name.
            </FeatureCard>
            <FeatureCard mark="C" title="Commit Date" gitFlag="%cd" accent={SHOWCASE_ORANGE_COLOR}>
              When this commit was created. A rebase, amend or cherry-pick moves it, so it can be later. Hidden until
              you turn it on.
            </FeatureCard>
          </FeatureGrid>
          <p className={`${bodyTextClassName} mt-3`}>
            To show it, open <ColumnsIcon className="inline align-[-2px]" /> <UiLabel>View</UiLabel> and tick{' '}
            <UiLabel>Commit Date</UiLabel>. Show either date, or both side by side.
          </p>
        </WhatsNewSection>

        <WhatsNewSection title="The date filter says what it filters">
          <FeatureGrid>
            <FeatureCard mark="⧗" title="Filter panel" gitFlag="--after / --before" accent={SHOWCASE_GREEN_COLOR}>
              Git filters by commit date, so the range is now labelled <UiLabel>Commit date</UiLabel>.
            </FeatureCard>
            <FeatureCard mark="≥" title="Right-click a date" accent={SHOWCASE_PURPLE_COLOR}>
              <UiLabel>Filter from this date</UiLabel> and <UiLabel>Filter to this date</UiLabel> are now on the{' '}
              <UiLabel>Commit Date</UiLabel> column, so they filter by the date you clicked.
            </FeatureCard>
          </FeatureGrid>
        </WhatsNewSection>

        <WhatsNewSection title="From a diff to the file">
          <FeatureCard mark="↗" title="Open File" accent={SHOWCASE_GREEN_COLOR}>
            A diff opened from the graph now has an <UiLabel>Open File</UiLabel> button at the top right of its editor.
            It opens the current, editable file in its own tab and keeps the diff open.
          </FeatureCard>
        </WhatsNewSection>
      </div>
    ),
  },
  {
    version: '5.25.0',
    headline: 'The details panel opens when you want a commit, not after every menu click.',
    illustration: <QuietMenusIllustration />,
    content: (
      <div className="space-y-6">
        <ContributorThanks login="tbuyukliev">
          This release comes from your feedback in{' '}
          <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/225">#225</ExternalLink>: copying a
          branch name from its badge opened the details panel every time, so you closed it every time. Thank you for
          explaining your workflow so clearly!
        </ContributorThanks>

        <WhatsNewSection title="Menus leave the panel alone">
          <p className={`${bodyTextClassName} mb-3`}>
            Especially on a small screen, the panel took space from the graph whenever an action happened to touch a
            commit. Right-click menus now work the way the commit row&apos;s own menu always has: they act, and the
            panel and your selection stay as they were.
          </p>
          <FeatureGrid>
            <FeatureCard mark="⑂" title="Branch and tag badges" accent={SHOWCASE_BLUE_COLOR}>
              <UiLabel>Copy Branch Name</UiLabel>, <UiLabel>Rename Branch...</UiLabel>, <UiLabel>Delete Branch</UiLabel>{' '}
              and every other badge action.
            </FeatureCard>
            <FeatureCard mark="@" title="Author and date cells" accent={SHOWCASE_GREEN_COLOR}>
              <UiLabel>Add Author to filter</UiLabel> and <UiLabel>Filter from this date</UiLabel> just filter.
            </FeatureCard>
            <FeatureCard mark="✓" title="Selection kept" accent={SHOWCASE_PURPLE_COLOR}>
              Commits you Ctrl-selected stay selected after a badge action.
            </FeatureCard>
          </FeatureGrid>
        </WhatsNewSection>

        <WhatsNewSection title="Double-click to check out, nothing else">
          <FeatureGrid>
            <FeatureCard mark="2×" title="Double-click a branch badge" gitFlag="git checkout" accent={SHOWCASE_ORANGE_COLOR}>
              Switches to the branch. A closed details panel stays closed.
            </FeatureCard>
            <FeatureCard mark="1×" title="Single click still selects" accent={SHOWCASE_BLUE_COLOR}>
              The row is selected at once and the panel opens a moment later, as usual. An open panel updates straight
              away.
            </FeatureCard>
          </FeatureGrid>
        </WhatsNewSection>
      </div>
    ),
  },
  {
    version: '5.24.0',
    headline: 'The Filter panel’s authors and Me button are ready the moment you open it.',
    illustration: <AuthorPrefetchIllustration />,
    content: (
      <div className="space-y-6">
        <ContributorThanks login="tbuyukliev">
          This release comes from your report in{' '}
          <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/221">#221</ExternalLink>: on a large
          repository the <UiLabel>Me</UiLabel> button sat disabled for seconds with no sign it was still loading.
          Thank you for another sharp catch!
        </ContributorThanks>

        <WhatsNewSection title="No more waiting on the Filter panel">
          <StepFlow>
            <Step label="1" title="Open a graph" accent={SHOWCASE_BLUE_COLOR}>
              Once the first commits are on screen, Speedy Git reads the repository’s authors in the background.
            </Step>
            <Step label="2" title="Open Filter" accent={SHOWCASE_GREEN_COLOR}>
              The <FilterIcon className="inline align-[-2px]" /> <UiLabel>Filter</UiLabel> button. The{' '}
              <UiLabel>Authors</UiLabel> list is already filled and <UiLabel>Me</UiLabel> is ready to click.
            </Step>
          </StepFlow>
        </WhatsNewSection>

        <WhatsNewSection title="Fast, and still up to date">
          <FeatureGrid>
            <FeatureCard mark="1" title="One list per repository" accent={SHOWCASE_BLUE_COLOR}>
              Each repository and submodule keeps its own author list for the session, so switching back never loads
              it again.
            </FeatureCard>
            <FeatureCard mark="+" title="New authors appear" accent={SHOWCASE_GREEN_COLOR}>
              Opening the panel shows the list at once and refreshes it behind the scenes, so someone whose first
              commit you just fetched joins the list.
            </FeatureCard>
            <FeatureCard mark="✓" title="Your picks stay" accent={SHOWCASE_PURPLE_COLOR}>
              Authors you already selected stay selected when the refreshed list arrives.
            </FeatureCard>
          </FeatureGrid>
        </WhatsNewSection>
      </div>
    ),
  },
  {
    version: '5.23.0',
    headline: 'Choose how long git commands may run, or turn the timeout off.',
    illustration: <GitTimeoutIllustration />,
    content: (
      <div className="space-y-6">
        <ContributorThanks login="tbuyukliev">
          This release comes from your report in{' '}
          <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/219">#219</ExternalLink>: a force
          push on a huge repository was stopped after 60 seconds, other commands after 30, and there was no setting
          to change either. Thank you for coming back with another one!
        </ContributorThanks>

        <WhatsNewSection title="One limit for every git command">
          <StepFlow>
            <Step label="1" title="Open View" accent={SHOWCASE_BLUE_COLOR}>
              The <ColumnsIcon className="inline align-[-2px]" /> <UiLabel>View</UiLabel> button on the right of the
              toolbar.
            </Step>
            <Step label="2" title="Go to the Git tab" accent={SHOWCASE_PURPLE_COLOR}>
              A new tab beside <UiLabel>View</UiLabel> and <UiLabel>AutoLinks</UiLabel>.
            </Step>
            <Step label="3" title="Set the seconds" accent={SHOWCASE_GREEN_COLOR}>
              Type into <UiLabel>Git command timeout</UiLabel>, then <UiLabel>Save</UiLabel>. The next command uses
              it, with no reload.
            </Step>
          </StepFlow>
          <div className="mt-3">
            <Screenshot
              src={gitTimeoutScreenshot}
              alt="The View button opens the Settings dialog, whose new Git tab has the Git command timeout box set to 60 seconds"
              width={686}
              height={349}
              caption={
                <>
                  <UiLabel>View</UiLabel> → <UiLabel>Git</UiLabel> → <UiLabel>Git command timeout</UiLabel>. The{' '}
                  <UiLabel>News</UiLabel> button reopens these notes.
                </>
              }
            />
          </div>
          <p className={`${bodyTextClassName} mt-3`}>
            It covers everything Speedy Git runs: loading the graph, push, pull, fetch, commit hooks and the rest, so
            there is no list of slow commands to learn. It is also <code>speedyGit.git.timeoutSeconds</code> in VS
            Code’s Settings.
          </p>
        </WhatsNewSection>

        <WhatsNewSection title="Pick a value">
          <FeatureGrid>
            <FeatureCard mark="60" title="Default: 60 seconds" accent={SHOWCASE_BLUE_COLOR}>
              Push, pull and fetch keep the 60 seconds they always had. Everything else had 30 and now gets 60 too.
            </FeatureCard>
            <FeatureCard mark="↑" title="As long as you need" accent={SHOWCASE_GREEN_COLOR}>
              No maximum. Values under 15 are raised to 15, so the graph can still load.
            </FeatureCard>
            <FeatureCard mark="0" title="No timeout" accent={SHOWCASE_ORANGE_COLOR}>
              Enter <UiLabel>0</UiLabel> and nothing is ever stopped. A command that stalls keeps running until you
              reload the window.
            </FeatureCard>
          </FeatureGrid>
        </WhatsNewSection>

        <WhatsNewSection title="What’s New, whenever you like">
          <div className="flex items-start gap-3">
            <span className="shrink-0">
              <ToolbarButtonSample
                icon={<GiftIcon className="h-6 w-6" />}
                label="News"
                accent={SHOWCASE_PURPLE_COLOR}
              />
            </span>
            <p className={bodyTextClassName}>
              The new <UiLabel>News</UiLabel> button, between <UiLabel>Settings</UiLabel> and{' '}
              <UiLabel>Help</UiLabel>, opens these notes at any time. The{' '}
              <ChevronLeftIcon className="inline align-[-2px]" /> and{' '}
              <ChevronRightIcon className="inline align-[-2px]" /> arrows at the bottom of this dialog step back
              through every earlier release, so a feature you missed is never more than a few clicks away.
            </p>
          </div>
        </WhatsNewSection>
      </div>
    ),
  },
  {
    version: '5.22.0',
    headline: 'Open Changes: review every file of a commit in one diff editor.',
    illustration: <OpenChangesIllustration />,
    content: (
      <div className="space-y-6">
        <ContributorThanks login="tbuyukliev">
          This release comes from your request in{' '}
          <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/217">#217</ExternalLink>, to see a
          commit’s full diff in one tab, like the <UiLabel>Open Changes</UiLabel> button in VS Code’s own Source
          Control view, instead of clicking each file.
        </ContributorThanks>

        <WhatsNewSection title="Every changed file, one scroll">
          <StepFlow>
            <Step label="1" title="Select a commit" accent={SHOWCASE_BLUE_COLOR}>
              Its changed files appear in the details panel, as before.
            </Step>
            <Step label="2" title="Click Open Changes" accent={SHOWCASE_ORANGE_COLOR}>
              The <OpenChangesIcon className="inline align-[-2px]" size={13} /> button sits beside the list / tree
              toggle. Hover it to see <UiLabel>Open Changes</UiLabel>.
            </Step>
            <Step label="3" title="Read it top to bottom" accent={SHOWCASE_GREEN_COLOR}>
              VS Code’s multi-file diff editor opens with every file stacked in one tab. Collapse the ones you have
              read.
            </Step>
          </StepFlow>
        </WhatsNewSection>

        <WhatsNewSection title="On a commit">
          <Screenshot
            src={showChangesCommitScreenshot}
            alt="The details panel's 5 files changed header with the Open Changes button beside the list and tree toggle"
            width={256}
            height={117}
            caption={
              <>
                <UiLabel>Open Changes</UiLabel> beside the list / tree toggle.
              </>
            }
          />
        </WhatsNewSection>

        <WhatsNewSection title="On staged and unstaged changes">
          <Screenshot
            src={showChangesUncommittedScreenshot}
            alt="The uncommitted changes in the details panel, with an Open Changes button beside Staged Changes and another beside Unstaged Changes"
            width={321}
            height={290}
            caption={
              <>
                One button per group, next to <UiLabel>Unstage All</UiLabel> and <UiLabel>Stage All</UiLabel>.
              </>
            }
          />
        </WhatsNewSection>

        <WhatsNewSection title="On every list of changed files">
          <FeatureGrid>
            <FeatureCard mark="●" title="A commit" gitFlag="git show" accent={SHOWCASE_BLUE_COLOR}>
              All of the commit’s files, compared with its first parent.
            </FeatureCard>
            <FeatureCard mark="±" title="Staged and unstaged" accent={SHOWCASE_GREEN_COLOR}>
              <UiLabel>Staged Changes</UiLabel> and <UiLabel>Unstaged Changes</UiLabel> each have their own button,
              next to <UiLabel>Unstage All</UiLabel> / <UiLabel>Stage All</UiLabel>.
            </FeatureCard>
            <FeatureCard mark="≡" title="A stash" accent={SHOWCASE_PURPLE_COLOR}>
              The stash’s <UiLabel>Changes</UiLabel> section opens the same way.
            </FeatureCard>
            <FeatureCard mark="⇄" title="A comparison" gitFlag="git diff A B" accent={SHOWCASE_ORANGE_COLOR}>
              The result of <UiLabel>Compare</UiLabel> opens as one diff, from the first ref to the second.
            </FeatureCard>
          </FeatureGrid>
        </WhatsNewSection>
      </div>
    ),
  },
  {
    version: '5.21.0',
    headline: 'Go to parent, child or HEAD now always lands, even when a filter hides the commit.',
    illustration: <CommitNavigationIllustration />,
    content: (
      <div className="space-y-6">
        <ContributorThanks login="tbuyukliev">
          This release comes from your request in{' '}
          <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/214">#214</ExternalLink>, to reach a
          topic branch’s fork point while the graph shows only your commits, so you can{' '}
          <UiLabel>Reset Current Branch to Here</UiLabel> and tidy the branch before review.
        </ContributorThanks>

        <WhatsNewSection title="Find the fork point in a filtered view">
          <StepFlow>
            <Step label="1" title="Go to it" accent={SHOWCASE_BLUE_COLOR}>
              Select a commit and click the <GoToHeadIcon className="inline h-3 w-3 align-[-1px]" /> icon beside a
              hash in the <UiLabel>Parent</UiLabel> or <UiLabel>Children</UiLabel> row of the details panel.
            </Step>
            <Step label="2" title="It is revealed" accent={SHOWCASE_PURPLE_COLOR}>
              If the <UiLabel>Authors</UiLabel> or <UiLabel>Message</UiLabel> filter hides it, the commit is shown
              anyway, dimmed, and selected. The rest of the filter still applies.
            </Step>
            <Step label="3" title="Act on it" accent={SHOWCASE_GREEN_COLOR}>
              Right-click it, for example to <UiLabel>Reset Current Branch to Here</UiLabel>.
            </Step>
          </StepFlow>
        </WhatsNewSection>

        <WhatsNewSection title="Click Go to parent or Go to child">
          <Screenshot
            src={goToParentChildrenScreenshot}
            alt="The details panel's Parent and Children rows, each hash followed by a Go to icon"
            width={380}
            height={134}
            caption={
              <>
                Every hash in <UiLabel>Parent</UiLabel> and <UiLabel>Children</UiLabel> has its own Go to icon.
              </>
            }
          />
        </WhatsNewSection>

        <WhatsNewSection title="The revealed commit joins the filtered graph">
          <Screenshot
            src={revealCommitScreenshot}
            alt="The graph filtered to one author, with a dimmed commit by another author selected, and the Filter panel showing 1 revealed commit with a Hide button"
            width={920}
            height={631}
            caption={
              <>
                Filtered to Bob Martinez, the fork point by another author is revealed, dimmed like a badged commit.
                The Filter panel counts it: <UiLabel>1 revealed commit</UiLabel>.
              </>
            }
          />
        </WhatsNewSection>

        <WhatsNewSection title="How it behaves">
          <FeatureGrid>
            <FeatureCard mark="◎" title="Go to HEAD too" accent={SHOWCASE_ORANGE_COLOR}>
              <UiLabel>HEAD</UiLabel> in the toolbar lands the same way, even when the <UiLabel>Branches</UiLabel>{' '}
              filter leaves out your current branch.
            </FeatureCard>
            <FeatureCard mark="⌚" title="Outside the dates" accent={SHOWCASE_BLUE_COLOR}>
              A commit outside the <UiLabel>Dates</UiLabel> range is fetched on its own and placed in the graph.
            </FeatureCard>
            <FeatureCard mark="✕" title="Hide them again" accent={SHOWCASE_PURPLE_COLOR}>
              Click <UiLabel>Hide</UiLabel> next to the count. Changing any filter or <UiLabel>Reset All</UiLabel>{' '}
              clears them too; a refresh keeps them.
            </FeatureCard>
            <FeatureCard mark="!" title="Children may be missing" accent={SHOWCASE_RED_COLOR}>
              When a date filter or a revealed commit means some children are not loaded, the{' '}
              <UiLabel>Children</UiLabel> row says so.
            </FeatureCard>
          </FeatureGrid>
        </WhatsNewSection>
      </div>
    ),
  },
  {
    version: '5.20.0',
    headline: 'Filter to your own commits and still see every branch tip.',
    illustration: <BadgedCommitsIllustration />,
    content: (
      <div className="space-y-6">
        <ContributorThanks login="tbuyukliev">
          This release comes from your requests in{' '}
          <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/208">#208</ExternalLink>, to keep
          the tip of <code>main</code> in reach while the graph shows only your commits and to pick yourself
          without typing, and in{' '}
          <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/209">#209</ExternalLink>, to start
          new branch names with your <code>git.branchPrefix</code>.
        </ContributorThanks>

        <WhatsNewSection title="Two new controls in the Filter panel">
          <Screenshot
            src={filtersShowBadgedScreenshot}
            alt="The Filter panel with the new Me button beside the Authors dropdown and the Always show badged commits checkbox with its 60% / 40% opacity toggle"
            width={517}
            height={246}
            caption={
              <>
                <UiLabel>Me</UiLabel> beside <UiLabel>Authors</UiLabel>, and <UiLabel>Always show badged commits</UiLabel>{' '}
                under <UiLabel>Message</UiLabel> with its <UiLabel>Opacity</UiLabel> choice.
              </>
            }
          />
        </WhatsNewSection>

        <WhatsNewSection title="Branch from main without clearing the filter">
          <StepFlow>
            <Step label="1" title="Filter to you" accent={SHOWCASE_BLUE_COLOR}>
              Open <UiLabel>Filter</UiLabel> and click the new <UiLabel>Me</UiLabel> button next to{' '}
              <UiLabel>Authors</UiLabel>: your commits, no typing. It uses your <code>git config user.email</code>.
            </Step>
            <Step label="2" title="Keep the badges" accent={SHOWCASE_PURPLE_COLOR}>
              Tick <UiLabel>Always show badged commits</UiLabel>. Commits by others that carry a branch, tag or
              HEAD badge come back.
            </Step>
            <Step label="3" title="Branch" accent={SHOWCASE_GREEN_COLOR}>
              Right-click the tip of <code>main</code> and pick <UiLabel>Create Branch Here...</UiLabel>.
            </Step>
          </StepFlow>
        </WhatsNewSection>

        <WhatsNewSection title="How it behaves">
          <FeatureGrid>
            <FeatureCard mark="◐" title="Dimmed, not hidden" accent={SHOWCASE_ORANGE_COLOR}>
              A commit shown only for its badge is dimmed, badge included, so your own commits stand out. Pick{' '}
              <UiLabel>60%</UiLabel> or <UiLabel>40%</UiLabel> next to the checkbox; graph lines stay at full
              strength.
            </FeatureCard>
            <FeatureCard mark="⑂" title="Only badges you can see" accent={SHOWCASE_GREEN_COLOR}>
              Tags and remote branches count only while <UiLabel>View</UiLabel> shows them.
            </FeatureCard>
            <FeatureCard mark="A" title="Authors and Message" accent={SHOWCASE_BLUE_COLOR}>
              It relaxes those two filters only. <UiLabel>Branches</UiLabel> and <UiLabel>Dates</UiLabel> still
              apply.
            </FeatureCard>
            <FeatureCard mark="✓" title="Remembered" accent={SHOWCASE_PURPLE_COLOR}>
              The checkbox keeps its state across reloads, and <UiLabel>Reset All</UiLabel> leaves it alone.
            </FeatureCard>
          </FeatureGrid>
        </WhatsNewSection>

        <WhatsNewSection title="Your branch prefix, already typed">
          <FeatureGrid>
            <FeatureCard mark="⑂" title="Create Branch" accent={SHOWCASE_GREEN_COLOR}>
              When VS Code’s <code>git.branchPrefix</code> is set, say to <code>feature/</code>,{' '}
              <UiLabel>Create Branch Here...</UiLabel> opens with it in the name box. Just type the rest.
            </FeatureCard>
            <FeatureCard mark="W" title="Create Worktree" accent={SHOWCASE_BLUE_COLOR}>
              A new branch for a worktree made from a commit starts with the prefix too. From a branch or tag, the
              suggested name still matches it.
            </FeatureCard>
          </FeatureGrid>
        </WhatsNewSection>
      </div>
    ),
  },
  {
    version: '5.19.0',
    headline: 'Custom keys (Jira, Linear, …) and issue numbers in commit messages are now links.',
    illustration: <AutolinksIllustration />,
    content: (
      <div className="space-y-6">
        <ContributorThanks login="jinho9265">
          This release comes from your request in{' '}
          <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/206">#206</ExternalLink>, to open
          the Jira ticket a commit message mentions straight from the graph.
        </ContributorThanks>

        <WhatsNewSection title="What you get">
          <Screenshot
            src={autolinksRowScreenshot}
            alt="A commit row whose message shows #123 and ABCD-3456 as links"
            width={383}
            height={41}
            caption={
              <>
                Links appear in the commit list, the details panel and the commit tooltip. Click one to open it in
                your browser; clicking a link in a row does not select the row.
              </>
            }
          />
        </WhatsNewSection>

        <WhatsNewSection title="Set up your own keys in the AutoLinks tab">
          <Screenshot
            src={settingsAutolinksScreenshot}
            alt="The Settings dialog open on its AutoLinks tab, with a custom autolink for MTN- filled in"
            width={687}
            height={529}
            pins={AUTOLINKS_SETTINGS_PINS}
          />
          <ScreenshotPinLegend>
            <ScreenshotPinLegendItem label="1" accent={SHOWCASE_BLUE_COLOR}>
              Click <UiLabel>View</UiLabel> in the toolbar…
            </ScreenshotPinLegendItem>
            <ScreenshotPinLegendItem label="2" accent={SHOWCASE_BLUE_COLOR}>
              …and open the <UiLabel>AutoLinks</UiLabel> tab.
            </ScreenshotPinLegendItem>
            <ScreenshotPinLegendItem label="3" accent={SHOWCASE_GREEN_COLOR}>
              <UiLabel>GitHub and GitLab references</UiLabel> link <code>#123</code> and <code>!123</code> to the
              repository’s issue, pull request or merge request. On by default.
            </ScreenshotPinLegendItem>
            <ScreenshotPinLegendItem label="4" accent={SHOWCASE_PURPLE_COLOR}>
              <UiLabel>Add autolink</UiLabel>: a prefix like <code>ABCD-</code> and a URL with{' '}
              <code>&lt;num&gt;</code> where the number goes. Same format as GitLens’s{' '}
              <code>gitlens.autolinks</code>.
            </ScreenshotPinLegendItem>
            <ScreenshotPinLegendItem label="5" accent={SHOWCASE_ORANGE_COLOR}>
              <UiLabel>Save autolinks</UiLabel>. An entry that is not valid is pointed out, and nothing is saved
              until it is fixed.
            </ScreenshotPinLegendItem>
          </ScreenshotPinLegend>
        </WhatsNewSection>
      </div>
    ),
  },
  {
    version: '5.18.3',
    headline: 'Stashes now show the untracked files they hold.',
    content: (
      <div className="space-y-6">
        <ContributorThanks login="asharifauzan">
          Thank you for reporting in{' '}
          <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/204">#204</ExternalLink> that a
          stash with untracked files showed “0 files changed”. It is fixed: the details panel now lists them, like{' '}
          <code>git stash show -u</code>.
        </ContributorThanks>

        <WhatsNewSection title="Everything in the stash, in one place">
          <FeatureGrid>
            <FeatureCard mark="U" title="Untracked files are listed" gitFlag="-u" accent={SHOWCASE_GREEN_COLOR}>
              Click a stash made with untracked files included. They appear in their own{' '}
              <UiLabel>Untracked Files</UiLabel> section, under the stash’s <UiLabel>Changes</UiLabel>, and the
              summary counts them — for example <UiLabel>1 file changed (1 untracked)</UiLabel>.
            </FeatureCard>
            <FeatureCard mark="↔" title="Open them like any file" accent={SHOWCASE_BLUE_COLOR}>
              Click an untracked file to see its stashed content in a diff, or open it at that stash with the file’s
              own icon.
            </FeatureCard>
          </FeatureGrid>
        </WhatsNewSection>
      </div>
    ),
  },
  {
    version: '5.18.0',
    headline: 'Jump to a commit’s parent or child straight from the details panel.',
    illustration: <CommitNavigationIllustration />,
    content: (
      <div className="space-y-6">
        <ContributorThanks login="nelson870708">
          This release comes from your request in{' '}
          <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/196">#196</ExternalLink>, to move
          between related commits without searching for a hash.
        </ContributorThanks>

        <ContributorThanks login="jinho9265">
          Thank you for reporting in{' '}
          <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/199">#199</ExternalLink> that a
          Compare with the working tree kept refreshing on its own. It is fixed: the result now stays put, and
          updates only when your files change.
        </ContributorThanks>

        <WhatsNewSection title="Parents and children, one click away">
          <FeatureGrid>
            <FeatureCard mark="→" title="Go to it" accent={SHOWCASE_ORANGE_COLOR}>
              Click the <GoToHeadIcon className="inline h-3 w-3 align-[-1px]" /> icon beside a hash —{' '}
              <UiLabel>Go to parent commit</UiLabel> or <UiLabel>Go to child commit</UiLabel>. The graph scrolls
              to it and highlights it, like Go to HEAD, and the details panel follows.
            </FeatureCard>
            <FeatureCard mark="C" title="New Children row" accent={SHOWCASE_GREEN_COLOR}>
              A new <UiLabel>Children</UiLabel> row under <UiLabel>Parents</UiLabel> lists the commits built on
              this one that are in the current view.
            </FeatureCard>
            <FeatureCard mark="?" title="Which parent is which?" accent={SHOWCASE_PURPLE_COLOR}>
              Hover a hash to see its commit message — handy for the two parents of a merge.
            </FeatureCard>
            <FeatureCard mark="#" title="Click to copy" accent={SHOWCASE_BLUE_COLOR}>
              A parent or child hash copies the full hash on click, just like <UiLabel>Hash</UiLabel>.
            </FeatureCard>
          </FeatureGrid>
          <p className={`${bodyTextClassName} mt-3`}>
            A parent further back than the loaded commits is loaded for you. If a filter hides it, a message
            says so.
          </p>
        </WhatsNewSection>
      </div>
    ),
  },
  {
    version: '5.17.0',
    headline: 'Speedy Git is now multi-tab — open a graph per repository and arrange them like any other editor.',
    illustration: <MultiTabIllustration />,
    content: (
      <div className="space-y-6">
        <ContributorThanks login="jinho9265">
          This release comes from your request in{' '}
          <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/195">#195</ExternalLink>, for more
          than one graph in a window — a parent repository beside its submodule, and a graph of its own per
          repository in a multi-root workspace.
        </ContributorThanks>

        <WhatsNewSection title="Open another graph">
          <div className="flex items-start gap-3">
            <span className="shrink-0">
              <ToolbarButtonSample
                icon={<NewTabIcon className="h-6 w-6" />}
                label="New Tab"
                accent={SHOWCASE_PURPLE_COLOR}
              />
            </span>
            <p className={bodyTextClassName}>
              The new <UiLabel>Open New Graph Tab</UiLabel> button sits beside <em>Go to HEAD</em> in every
              graph’s toolbar. One click opens another graph straight away — no picker, no confirmation — on the
              same repository, in the same editor group.{' '}
              <UiLabel>Speedy Git: Open New Graph Tab</UiLabel> in the Command Palette does the same. Each tab is
              titled with the repository or submodule it is showing.
            </p>
          </div>
        </WhatsNewSection>

        <WhatsNewSection title="Arrange them the VS Code way">
          <FeatureGrid>
            <FeatureCard mark="S" title="Split left and right" accent={SHOWCASE_BLUE_COLOR}>
              Drag a graph into another editor group: one repository on the left, another on the right. VS Code’s
              own editor groups do the arranging, so Speedy Git adds no tab bar of its own.
            </FeatureCard>
            <FeatureCard mark="P" title="Parent and submodule" accent={SHOWCASE_PURPLE_COLOR}>
              Keep the parent repository open while a second graph follows its submodule. Moving the submodule’s
              pointer now refreshes both views.
            </FeatureCard>
            <FeatureCard mark="2" title="Two views, one repository" accent={SHOWCASE_GREEN_COLOR}>
              The same repository may be open in several tabs — one following a release branch while the other
              searches development history.
            </FeatureCard>
            <FeatureCard mark="I" title="Independent by design" accent={SHOWCASE_ORANGE_COLOR}>
              Repository and submodule selection, filters, search, selection, compare slots, columns and scroll
              belong to their tab. Changing one never disturbs another.
            </FeatureCard>
          </FeatureGrid>
        </WhatsNewSection>

        <WhatsNewSection title="A repository beside its submodule, in three moves">
          <StepFlow>
            <Step label="1" title="Open" accent={SHOWCASE_BLUE_COLOR}>
              Click <UiLabel>Open New Graph Tab</UiLabel> in the toolbar of the graph you are in.
            </Step>
            <Step label="2" title="Split" accent={SHOWCASE_PURPLE_COLOR}>
              Drag the new tab to the side, or use VS Code’s own split-editor command.
            </Step>
            <Step label="3" title="Point it somewhere" accent={SHOWCASE_GREEN_COLOR}>
              Switch the new graph to another repository or into a submodule. The graph you came from stays
              exactly as you left it.
            </Step>
          </StepFlow>
        </WhatsNewSection>

        <WhatsNewSection title="Every view keeps its bearings">
          <FeatureGrid>
            <FeatureCard mark="↩" title="Opening returns you there" accent={SHOWCASE_BLUE_COLOR}>
              <UiLabel>Show Speedy Git</UiLabel>, <code>Ctrl/Cmd+Shift+G</code> and the status bar item reveal the
              graph you were last in, and create one only when none is open. <UiLabel>Open in Speedy Git</UiLabel>{' '}
              in the Source Control view reveals a graph already showing that repository, or opens a new one.
              Neither ever retargets a graph you have open.
            </FeatureCard>
            <FeatureCard mark="!" title="Nothing acts on stale state" accent={SHOWCASE_RED_COLOR}>
              Views of one working tree say so while another is mid-operation — a notice only; no control is ever
              disabled by another view’s work. Reset, rebase, force-push, delete branch and drop commit now re-read
              their target first and refuse if it moved, and an open diff keeps the repository it came from.
            </FeatureCard>
          </FeatureGrid>
          <p className={`${bodyTextClassName} mt-3`}>
            Auto-refresh also reaches linked worktrees and submodules now, where <code>.git</code> is a file rather
            than a folder. Graph tabs themselves are session-only: reloading the window does not bring them back.
          </p>
        </WhatsNewSection>

        <WhatsNewSection title="Toolbar buttons fit narrow views">
          <p className={bodyTextClassName}>
            When space is tight, the right-hand buttons move into a <UiLabel>…</UiLabel> dropdown first,
            followed by the left-hand buttons. Widen the view and they return. Your label and button visibility
            settings still apply, and each button keeps its right-click menu.
          </p>
        </WhatsNewSection>
      </div>
    ),
  },
  {
    version: '5.16.0',
    headline: 'Create fixup and squash commits from the graph, then autosquash them when you rebase.',
    illustration: <AutosquashIllustration />,
    content: (
      <div className="space-y-6">
        <ContributorThanks login="nelson870708">
          This release comes from your request in{' '}
          <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/194">#194</ExternalLink>, asking
          for fixup and squash commits without dropping to the command line.
        </ContributorThanks>

        <WhatsNewSection title="Four kinds, one right-click">
          <p className={`${bodyTextClassName} mb-3`}>
            Right-click any commit and pick <UiLabel>Create Fixup Commit…</UiLabel>. It creates a new commit on
            HEAD that targets the one you clicked, in any of git&apos;s four kinds:
          </p>
          <FeatureGrid>
            <FeatureCard mark="F" title="Fixup" gitFlag="--fixup" accent={SHOWCASE_BLUE_COLOR}>
              Add your changes; the target keeps its message.
            </FeatureCard>
            <FeatureCard mark="S" title="Squash" gitFlag="--squash" accent={SHOWCASE_PURPLE_COLOR}>
              Add your changes and combine the messages, with an optional note of your own.
            </FeatureCard>
            <FeatureCard mark="A" title="Amend" gitFlag="--fixup=amend:" accent={SHOWCASE_ORANGE_COLOR}>
              Add your changes and give the target a new message.
            </FeatureCard>
            <FeatureCard mark="R" title="Reword" gitFlag="--fixup=reword:" accent={SHOWCASE_GREEN_COLOR}>
              Just give the target a new message.
            </FeatureCard>
          </FeatureGrid>
          <p className={`${bodyTextClassName} mt-3`}>
            Choose staged changes only or all tracked changes (<code>-a</code>), and the command preview shows
            exactly what runs.
          </p>
        </WhatsNewSection>

        <WhatsNewSection title="Apply them with autosquash">
          <StepFlow>
            <Step label="1" title="Create" accent={SHOWCASE_BLUE_COLOR}>
              <UiLabel>Create Fixup Commit…</UiLabel> on each commit you want to change.
            </Step>
            <Step label="2A" title="Rebase" accent={SHOWCASE_PURPLE_COLOR}>
              <UiLabel>Rebase Current Branch onto This Commit</UiLabel> has a new <em>Autosquash</em> checkbox
              that folds them into their targets and tells you how many will be applied.
            </Step>
            <Step label="2B" title="Interactive rebase" accent={SHOWCASE_GREEN_COLOR} alternative>
              <UiLabel>Interactive Rebase onto This Commit</UiLabel> moves each one under its target before you start — you can
              still adjust the plan or uncheck it.
            </Step>
          </StepFlow>
        </WhatsNewSection>
      </div>
    ),
  },
  {
    version: '5.15.0',
    headline: 'Double-click a branch badge to switch branches.',
    content: (
      <>
        <section className={calloutClassName}>
          <h3 className={dialogSectionLabelClassName}>Thanks to our contributor</h3>
          <p className={bodyTextClassName}>
            Thanks to <ExternalLink url="https://github.com/brainz80">@brainz80</ExternalLink> for requesting
            faster branch switching in{' '}
            <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/193">#193</ExternalLink>!
          </p>
        </section>
        <ul className={`${bodyTextClassName} mt-4 space-y-3`}>
          <li>
            <strong className="text-[var(--vscode-foreground)]">Local branches:</strong>{' '}
            double-click a branch badge to switch without pulling. This also works on combined
            local/cloud badges and branch badges inside the +N popover.
          </li>
          <li>
            <strong className="text-[var(--vscode-foreground)]">Remote branches:</strong>{' '}
            if a local branch of that name already exists, choose Pull or No pull in the familiar
            Checkout dialog. Pull is selected by default and uses the local branch&apos;s configured
            upstream. If there is no local counterpart, a tracking branch is created from the remote you clicked.
          </li>
          <li>
            If changes block checkout, you can choose to stash tracked changes first. A branch already
            checked out in another worktree offers to open that worktree. Right-click menus remain available.
          </li>
        </ul>
      </>
    ),
  },
  {
    version: '5.14.0',
    headline: 'Search now reaches branches, tags and authors — and understands more than one word at a time.',
    content: (
      <>
        <section className={calloutClassName}>
          <h3 className={dialogSectionLabelClassName}>Thanks to our contributor</h3>
          <p className={bodyTextClassName}>
            This release comes from a request by{' '}
            <ExternalLink url="https://github.com/nelson870708">@nelson870708</ExternalLink> in{' '}
            <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/191">#191</ExternalLink>
            , asking that search look beyond commit messages — you usually remember who wrote a commit,
            or which branch or tag it belongs to. Thank you!
          </p>
        </section>

        <p className={`${bodyTextClassName} mt-4`}>
          Search already covered the message, the author name and the commit hash. It now also matches:
        </p>

        <ul className={`${bodyTextClassName} mt-3 space-y-2`}>
          <li>
            <strong className="text-[var(--vscode-foreground)]">Branch and tag names.</strong> As
            substrings, like the message — <code>feature</code> finds <code>feature/new-ui</code>,{' '}
            <code>v1.2</code> finds <code>v1.2.0</code>. A remote branch answers to both{' '}
            <code>main</code> and <code>origin/main</code>.
          </li>
          <li>
            <strong className="text-[var(--vscode-foreground)]">Author email.</strong> What you
            actually type when the display name is “John Smith” but you remember{' '}
            <code>john.smith</code>.
          </li>
        </ul>

        <section className={`${calloutClassName} mt-4`}>
          <h3 className={dialogSectionLabelClassName}>Several words now work the way you expect</h3>
          <p className={bodyTextClassName}>
            <code>john fix</code> used to search for that exact text and find nothing. It is now two
            terms, and a commit matches when <em>both</em> match it somewhere — so this finds a commit
            by John about a fix. Wrap words in <code>&quot;quotes&quot;</code> to search for the phrase
            itself. That is the whole syntax: no regex, no toggles.
          </p>
        </section>

        <p className={`${bodyTextClassName} mt-4`}>
          With this many fields able to match, the row highlight alone no longer says <em>why</em> a row
          matched — so the matching text is now boxed where it lands, inside the message, the author, the
          hash and the ref badge. Your place in the results also survives loading another batch or
          typing another character, instead of jumping back to the first match.
        </p>
      </>
    ),
  },
  {
    version: '5.13.0',
    headline: 'A worktree folder can now keep your branch name’s slashes, instead of always flattening them.',
    content: (
      <>
        <section className={calloutClassName}>
          <h3 className={dialogSectionLabelClassName}>Thanks to our contributor</h3>
          <p className={bodyTextClassName}>
            This release comes from a request by{' '}
            <ExternalLink url="https://github.com/nelson870708">@nelson870708</ExternalLink> in{' '}
            <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/189">#189</ExternalLink>
            , asking that a branch’s directory structure be preserved when creating a worktree.
            Thank you!
          </p>
        </section>

        <p className={`${bodyTextClassName} mt-4`}>
          Creating a worktree from <code>feat/branch1</code> used to suggest one folder,{' '}
          <code>feat-branch1</code>, with the <code>/</code> flattened away. The Create Worktree dialog
          now offers both shapes, each showing its own complete path:
        </p>

        <ul className={`${bodyTextClassName} mt-3 space-y-2`}>
          <li>
            <strong className="text-[var(--vscode-foreground)]">Nested path</strong> —{' '}
            <code>&lt;base&gt;/feat/branch1</code>, mirroring how you already organise your branches.
          </li>
          <li>
            <strong className="text-[var(--vscode-foreground)]">Flatten path</strong> —{' '}
            <code>&lt;base&gt;/feat-branch1</code>, what previous versions always did.
          </li>
        </ul>

        <p className={`${bodyTextClassName} mt-3`}>
          The selected row’s box is editable exactly as the single box was; the other stays readable so
          you can compare the two before choosing. A small link below them saves your pick as the
          default. Branch names without a <code>/</code> are unchanged — one label, one box, as before.
        </p>

        <section className={`${calloutClassName} mt-4`}>
          <h3 className={dialogSectionLabelClassName}>Nesting does not leave empty folders behind</h3>
          <p className={bodyTextClassName}>
            Removing a worktree now also deletes the folders that removal just emptied, stopping before
            your configured base path, which is never touched. Pruning sweeps the base path the same
            way. Worktrees you placed somewhere custom are left entirely alone.
          </p>
        </section>
      </>
    ),
  },
  {
    version: '5.12.0',
    headline: 'You can now amend the last commit without leaving the graph.',
    content: (
      <>
        <p className={bodyTextClassName}>
          Right-click the commit you have checked out and pick{' '}
          <em>Amend Last Commit…</em>. The dialog opens with that commit’s existing message already in
          it — the whole message, body and trailers included, not just the first line.
        </p>

        <ul className={`${bodyTextClassName} mt-3 space-y-2`}>
          <li>
            <strong className="text-[var(--vscode-foreground)]">Fix the message.</strong> The most
            common reason to amend, and on its own it changes nothing else.
          </li>
          <li>
            <strong className="text-[var(--vscode-foreground)]">Fold in staged files — only if you
            ask.</strong> A checkbox tells you how many files are staged, and it is{' '}
            <em>off</em> by default. Plain <code>git commit --amend</code> swallows whatever is in the
            index; here, files you staged for the <em>next</em> commit stay staged for it.
          </li>
          <li>
            <strong className="text-[var(--vscode-foreground)]">Force push afterwards.</strong> When
            the commit is already on a remote and your branch tracks one, a checkbox offers the push
            as a second step. The command preview spells out what it runs —{' '}
            <code>--force-with-lease</code>.
          </li>
        </ul>

        <section className={`${calloutClassName} mt-4`}>
          <h3 className={dialogSectionLabelClassName}>Amending a commit you have pushed</h3>
          <p className={bodyTextClassName}>
            Amending replaces the commit rather than adding to it, so a commit that is already on a
            remote will need a force push before the two agree again. The dialog says so before you
            confirm, and names the branch that will move — worth reading if more than one branch sits
            on the commit, because only the checked-out one follows the rewrite.
          </p>
        </section>

        <p className={`${bodyTextClassName} mt-4`}>
          Amending runs your <code>pre-commit</code> and <code>commit-msg</code> hooks, even when only
          the message changed. If they take a while the dialog says it is waiting on them and lets you
          stop waiting, rather than looking frozen.
        </p>
      </>
    ),
  },
  {
    version: '5.11.0',
    headline: 'You can now merge from a commit, a remote branch or a tag — not just a local branch.',
    content: (
      <>
        <p className={bodyTextClassName}>
          Merging used to be offered only when you right-clicked a local branch badge. It is now on
          three more places, each running the merge you would type yourself:
        </p>

        <ul className={`${bodyTextClassName} mt-3 space-y-2`}>
          <li>
            <strong className="text-[var(--vscode-foreground)]">Any commit row.</strong> Right-click a
            commit and pick <em>Merge into Current Branch</em>. Useful when the point you want is not
            the tip of a branch — or when that branch’s badge is not on screen.
          </li>
          <li>
            <strong className="text-[var(--vscode-foreground)]">A remote branch badge.</strong> Merges{' '}
            <code>origin/main</code> itself, not a local branch that happens to share the name.
          </li>
          <li>
            <strong className="text-[var(--vscode-foreground)]">A tag badge.</strong> Merge a release
            tag straight into the branch you are on.
          </li>
        </ul>

        <section className={`${calloutClassName} mt-4`}>
          <h3 className={dialogSectionLabelClassName}>If a merge hits a conflict</h3>
          <p className={bodyTextClassName}>
            <em>Continue Merge</em> and <em>Abort Merge</em> now appear in the right-click menus for as
            long as the merge is paused, so you can finish it or back out without leaving the graph.
            They are still there if you close the window and come back.
          </p>
        </section>
      </>
    ),
  },
  {
    version: '5.10.1',
    headline: 'Submodule changes now show which commit the submodule moved to.',
    content: (
      <>
        <section className={calloutClassName}>
          <h3 className={dialogSectionLabelClassName}>Thanks to our contributor</h3>
          <p className={bodyTextClassName}>
            This release comes from a report by{' '}
            <ExternalLink url="https://github.com/jinho9265">@jinho9265</ExternalLink> in{' '}
            <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/issues/184">#184</ExternalLink>
            , who not only found that submodule diffs opened empty but worked out exactly why and
            what the fix should look like. Their first issue — thank you!
          </p>
        </section>

        <p className={`${bodyTextClassName} mt-4`}>
          Opening a commit that moves a submodule to a new commit used to show a diff that was blank
          on both sides. A submodule is not a file: this repository stores only a pointer to a commit
          that lives in the submodule’s own repository, so there was never any content here to show.
          Both sides now show that pointer, just as <code>git diff</code> does — so the diff tells you
          which commit the submodule moved from and to.
        </p>

        <pre className={`${calloutClassName} mt-3 overflow-x-auto text-xs leading-relaxed`}>
          <span style={DELETED_LINE_STYLE}>- Subproject commit f4b7306bdab79fb7fc3fad64c2cf98667147d892</span>
          {'\n'}
          <span style={ADDED_LINE_STYLE}>+ Subproject commit ec5f862988547fabd5c10efa49c288469314e41a</span>
        </pre>

        <p className={`${bodyTextClassName} mt-4`}>
          Submodule rows are marked with a <SubmoduleBadge /> badge, since a two-line diff is
          otherwise hard to tell from a broken one. Uncommitted submodule changes, which previously
          could not be opened at all, now work the same way.
        </p>
      </>
    ),
  },
  {
    version: '5.10.0',
    headline: 'Branch badges now say where a branch lives with icons instead of words.',
    content: (
      <>
        <section className={calloutClassName}>
          <p className={bodyTextClassName}>
            This release started with a contribution from{' '}
            <ExternalLink url="https://github.com/jayll1303">@jayll1303</ExternalLink>, who noticed
            that spelling out <code>main ⇄ origin/main</code> ate a lot of row width on a small
            screen and proposed the cloud icon in{' '}
            <ExternalLink url="https://github.com/onlineeric/speedy-git-ext/pull/181">#181</ExternalLink>
            . Their first contribution — thank you!
          </p>
        </section>

        <p className={`${bodyTextClassName} mt-4`}>
          The fork glyph <InlineRefBadge><BranchIcon /></InlineRefBadge> now means “exists locally”
          and the cloud <InlineRefBadge><CloudIcon /></InlineRefBadge> means “exists on a remote”, so
          a branch that is both reads as the two combined. Remote names moved into the badge’s
          tooltip, and a branch pushed to several remotes shows how many.
        </p>

        <RefBadgeLegend className="mt-4" />
      </>
    ),
  },
];

/**
 * The entry the running version should show — its series' latest notes at or
 * below it — or `undefined` when there are none or they were already dismissed.
 */
export function findUnseenWhatsNewEntry(
  whatsNew: Pick<WhatsNewPayload, 'version' | 'lastShownVersion'>,
): WhatsNewEntry | undefined {
  return chooseUnseenWhatsNewEntry(whatsNew, WHATS_NEW_ENTRIES);
}

/** Every entry newest first: what the dialog's arrows step through. */
export const WHATS_NEW_ENTRIES_NEWEST_FIRST: readonly WhatsNewEntry[] = sortWhatsNewEntriesNewestFirst(WHATS_NEW_ENTRIES);
