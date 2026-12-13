import { router } from '@inertiajs/core';
import { Link, Head } from '@inertiajs/react';
import classNames from 'classnames';
import React, { PropsWithChildren, useState } from 'react';
import useRoute from '@/Hooks/useRoute';
import useTypedPage from '@/Hooks/useTypedPage';
import ApplicationMark from '@/Components/ApplicationMark';
import Banner from '@/Components/Banner';
import Dropdown from '@/Components/Dropdown';
import DropdownLink from '@/Components/DropdownLink';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
/* @chisel-teams */
import { Team } from '@/types';
/* @end-chisel-teams */

interface Props {
  title: string;
  renderHeader?: () => React.JSX.Element;
}

export default function AppLayout({
  title,
  renderHeader,
  children,
}: PropsWithChildren<Props>) {
  const page = useTypedPage();
  const route = useRoute();
  const [showingNavigationDropdown, setShowingNavigationDropdown] =
    useState(false);

  /* @chisel-teams */
  function switchToTeam(e: React.FormEvent, team: Team) {
    e.preventDefault();
    router.put(
      route('current-team.update'),
      {
        team_id: team.id,
      },
      {
        preserveState: false,
      },
    );
  }
  /* @end-chisel-teams */

  function logout(e: React.FormEvent) {
    e.preventDefault();
    router.post(route('logout'));
  }

  return (
    <div>
      <Head title={title} />

      <Banner />

      <div className="min-h-screen bg-muted">
        <nav className="border-b border-border bg-card">
          {/* <!-- Primary Navigation Menu --> */}
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 justify-between">
              <div className="flex">
                {/* <!-- Logo --> */}
                <div className="flex shrink-0 items-center">
                  <Link href={route('dashboard')}>
                    <ApplicationMark className="block h-9 w-auto" />
                  </Link>
                </div>

                {/* <!-- Navigation Links --> */}
                <div className="hidden space-x-8 sm:-my-px sm:ml-10 sm:flex">
                  <NavLink
                    href={route('dashboard')}
                    active={route().current('dashboard')}
                  >
                    Dashboard
                  </NavLink>
                </div>
              </div>

              <div className="hidden sm:ml-6 sm:flex sm:items-center">
                {/* @chisel-teams */}
                <div className="relative ml-3">
                  {/* <!-- Teams Dropdown --> */}
                  {page.props.jetstream.hasTeamFeatures ? (
                    <Dropdown
                      align="right"
                      width="60"
                      renderTrigger={() => (
                        <span className="inline-flex rounded-md">
                          <button
                            type="button"
                            className="inline-flex items-center rounded-md border border-transparent bg-card px-3 py-2 text-sm leading-4 font-medium text-muted-foreground transition duration-150 ease-in-out hover:text-foreground focus:bg-accent focus:outline-hidden active:bg-accent"
                          >
                            {page.props.auth.user?.current_team?.name}

                            <svg
                              className="-mr-0.5 ml-2 h-4 w-4"
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 3a1 1 0 01.707.293l3 3a1 1 0 01-1.414 1.414L10 5.414 7.707 7.707a1 1 0 01-1.414-1.414l3-3A1 1 0 0110 3zm-3.707 9.293a1 1 0 011.414 0L10 14.586l2.293-2.293a1 1 0 011.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </button>
                        </span>
                      )}
                    >
                      <div className="w-60">
                        {/* <!-- Team Management --> */}
                        {page.props.jetstream.hasTeamFeatures ? (
                          <>
                            <div className="block px-4 py-2 text-xs text-muted-foreground">
                              Manage Team
                            </div>

                            {/* <!-- Team Settings --> */}
                            <DropdownLink
                              href={route('teams.show', [
                                page.props.auth.user!.current_team!,
                              ])}
                            >
                              Team Settings
                            </DropdownLink>

                            {page.props.jetstream.canCreateTeams ? (
                              <DropdownLink href={route('teams.create')}>
                                Create New Team
                              </DropdownLink>
                            ) : null}

                            <div className="border-t border-border" />

                            {/* <!-- Team Switcher --> */}
                            <div className="block px-4 py-2 text-xs text-muted-foreground">
                              Switch Teams
                            </div>

                            {page.props.auth.user?.all_teams?.map((team) => (
                              <form
                                onSubmit={(e) => switchToTeam(e, team)}
                                key={team.id}
                              >
                                <DropdownLink as="button">
                                  <div className="flex items-center">
                                    {team.id ==
                                      page.props.auth.user?.current_team_id && (
                                      <svg
                                        className="mr-2 h-5 w-5 text-green-400"
                                        fill="none"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                      >
                                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                      </svg>
                                    )}
                                    <div>{team.name}</div>
                                  </div>
                                </DropdownLink>
                              </form>
                            ))}
                          </>
                        ) : null}
                      </div>
                    </Dropdown>
                  ) : null}
                </div>
                {/* @end-chisel-teams */}

                {/* <!-- Settings Dropdown --> */}
                <div className="relative ml-3">
                  <Dropdown
                    align="right"
                    width="48"
                    renderTrigger={() => (
                      <>
                        {/* @chisel-profile-photos */}
                        {page.props.jetstream.managesProfilePhotos ? (
                          <button className="flex rounded-full border-2 border-transparent text-sm transition focus:border-ring focus:outline-hidden">
                            <img
                              className="h-8 w-8 rounded-full object-cover"
                              src={page.props.auth.user?.profile_photo_url}
                              alt={page.props.auth.user?.name}
                            />
                          </button>
                        ) : null}
                        {/* @end-chisel-profile-photos */}

                        {!page.props.jetstream.managesProfilePhotos ? (
                          <span className="inline-flex rounded-md">
                            <button
                              type="button"
                              className="inline-flex items-center rounded-md border border-transparent bg-card px-3 py-2 text-sm leading-4 font-medium text-muted-foreground transition duration-150 ease-in-out hover:text-foreground focus:bg-accent focus:outline-hidden active:bg-accent"
                            >
                              {page.props.auth.user?.name}

                              <svg
                                className="-mr-0.5 ml-2 h-4 w-4"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                                />
                              </svg>
                            </button>
                          </span>
                        ) : null}
                      </>
                    )}
                  >
                    {/* <!-- Account Management --> */}
                    <div className="block px-4 py-2 text-xs text-muted-foreground">
                      Manage Account
                    </div>

                    <DropdownLink href={route('profile.show')}>
                      Profile
                    </DropdownLink>

                    {/* @chisel-api */}
                    {page.props.jetstream.hasApiFeatures ? (
                      <DropdownLink href={route('api-tokens.index')}>
                        API Tokens
                      </DropdownLink>
                    ) : null}
                    {/* @end-chisel-api */}

                    <div className="border-t border-border"></div>

                    {/* <!-- Authentication --> */}
                    <form onSubmit={logout}>
                      <DropdownLink as="button">Log Out</DropdownLink>
                    </form>
                  </Dropdown>
                </div>
              </div>

              {/* <!-- Hamburger --> */}
              <div className="-mr-2 flex items-center sm:hidden">
                <button
                  onClick={() =>
                    setShowingNavigationDropdown(!showingNavigationDropdown)
                  }
                  className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground transition duration-150 ease-in-out hover:bg-accent hover:text-muted-foreground focus:bg-accent focus:text-muted-foreground focus:outline-hidden"
                >
                  <svg
                    className="h-6 w-6"
                    stroke="currentColor"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      className={classNames({
                        hidden: showingNavigationDropdown,
                        'inline-flex': !showingNavigationDropdown,
                      })}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                    <path
                      className={classNames({
                        hidden: !showingNavigationDropdown,
                        'inline-flex': showingNavigationDropdown,
                      })}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* <!-- Responsive Navigation Menu --> */}
          <div
            className={classNames('sm:hidden', {
              block: showingNavigationDropdown,
              hidden: !showingNavigationDropdown,
            })}
          >
            <div className="space-y-1 pt-2 pb-3">
              <ResponsiveNavLink
                href={route('dashboard')}
                active={route().current('dashboard')}
              >
                Dashboard
              </ResponsiveNavLink>
            </div>

            {/* <!-- Responsive Settings Options --> */}
            <div className="border-t border-border pt-4 pb-1">
              <div className="flex items-center px-4">
                {/* @chisel-profile-photos */}
                {page.props.jetstream.managesProfilePhotos ? (
                  <div className="mr-3 shrink-0">
                    <img
                      className="h-10 w-10 rounded-full object-cover"
                      src={page.props.auth.user?.profile_photo_url}
                      alt={page.props.auth.user?.name}
                    />
                  </div>
                ) : null}
                {/* @end-chisel-profile-photos */}

                <div>
                  <div className="text-base font-medium text-foreground">
                    {page.props.auth.user?.name}
                  </div>
                  <div className="text-sm font-medium text-muted-foreground">
                    {page.props.auth.user?.email}
                  </div>
                </div>
              </div>

              <div className="mt-3 space-y-1">
                <ResponsiveNavLink
                  href={route('profile.show')}
                  active={route().current('profile.show')}
                >
                  Profile
                </ResponsiveNavLink>

                {/* @chisel-api */}
                {page.props.jetstream.hasApiFeatures ? (
                  <ResponsiveNavLink
                    href={route('api-tokens.index')}
                    active={route().current('api-tokens.index')}
                  >
                    API Tokens
                  </ResponsiveNavLink>
                ) : null}
                {/* @end-chisel-api */}

                {/* <!-- Authentication --> */}
                <form method="POST" onSubmit={logout}>
                  <ResponsiveNavLink as="button">Log Out</ResponsiveNavLink>
                </form>

                {/* @chisel-teams */}
                {/* <!-- Team Management --> */}
                {page.props.jetstream.hasTeamFeatures ? (
                  <>
                    <div className="border-t border-border"></div>

                    <div className="block px-4 py-2 text-xs text-muted-foreground">
                      Manage Team
                    </div>

                    {/* <!-- Team Settings --> */}
                    <ResponsiveNavLink
                      href={route('teams.show', [
                        page.props.auth.user!.current_team!,
                      ])}
                      active={route().current('teams.show')}
                    >
                      Team Settings
                    </ResponsiveNavLink>

                    {page.props.jetstream.canCreateTeams ? (
                      <ResponsiveNavLink
                        href={route('teams.create')}
                        active={route().current('teams.create')}
                      >
                        Create New Team
                      </ResponsiveNavLink>
                    ) : null}

                    <div className="border-t border-border"></div>

                    {/* <!-- Team Switcher --> */}
                    <div className="block px-4 py-2 text-xs text-muted-foreground">
                      Switch Teams
                    </div>
                    {page.props.auth.user?.all_teams?.map((team) => (
                      <form
                        onSubmit={(e) => switchToTeam(e, team)}
                        key={team.id}
                      >
                        <ResponsiveNavLink as="button">
                          <div className="flex items-center">
                            {team.id ==
                              page.props.auth.user?.current_team_id && (
                              <svg
                                className="mr-2 h-5 w-5 text-green-400"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                              </svg>
                            )}
                            <div>{team.name}</div>
                          </div>
                        </ResponsiveNavLink>
                      </form>
                    ))}
                  </>
                ) : null}
                {/* @end-chisel-teams */}
              </div>
            </div>
          </div>
        </nav>

        {/* <!-- Page Heading --> */}
        {renderHeader ? (
          <header className="bg-card shadow-sm">
            <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
              {renderHeader()}
            </div>
          </header>
        ) : null}

        {/* <!-- Page Content --> */}
        <main>{children}</main>
      </div>
    </div>
  );
}
